/**
 * Deploy Firebase configuration (rules, auth, etc.)
 *
 * Usage:
 *   1. Save your Firebase service account as scripts/serviceAccountKey.json
 *   2. Run: node scripts/deploy.js
 *
 * Prerequisites:
 *   - Service account must have Firebase Admin and Firestore Admin roles
 *   - Firestore must be initialized in the Firebase project
 */

const { GoogleAuth } = require('google-auth-library');
const fs = require('fs');
const path = require('path');
const https = require('https');

const SERVICE_ACCOUNT_PATH = path.join(__dirname, 'serviceAccountKey.json');
const FIRESTORE_RULES_PATH = path.join(__dirname, '..', 'docs', 'firestore.rules');
const STORAGE_RULES_PATH = path.join(__dirname, '..', 'docs', 'storage.rules');

const SCOPES = [
  'https://www.googleapis.com/auth/cloud-platform',
  'https://www.googleapis.com/auth/firebase',
  'https://www.googleapis.com/auth/firebase.readonly',
  'https://www.googleapis.com/auth/identitytoolkit',
];

async function getAuthToken() {
  const auth = new GoogleAuth({
    keyFilename: SERVICE_ACCOUNT_PATH,
    scopes: SCOPES,
  });
  const client = await auth.getClient();
  const token = await client.getAccessToken();
  return token.token;
}

function request(method, url, body = null) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const options = {
      method,
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${globalToken}`,
      },
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: data ? JSON.parse(data) : null });
        } catch {
          resolve({ status: res.statusCode, data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

let globalToken = null;

async function getProjectId() {
  const raw = fs.readFileSync(SERVICE_ACCOUNT_PATH, 'utf-8');
  const sa = JSON.parse(raw);
  return sa.project_id;
}

async function deployFirestoreRules(projectId) {
  console.log('  → Déploiement des règles Firestore...');
  const rules = fs.readFileSync(FIRESTORE_RULES_PATH, 'utf-8');

  // Step 1: get the current release name
  const rel = await request(
    'GET',
    `https://firebaserules.googleapis.com/v1/projects/${projectId}/releases/cloud.firestore`
  );
  if (rel.status !== 200) {
    console.log(`  ⚠  Aucune release Firestore trouvée (${rel.status}). Création...`);
  }

  // Step 2: upload the ruleset
  const rs = await request('POST', `https://firebaserules.googleapis.com/v1/projects/${projectId}/rulesets`, {
    source: { files: [{ name: 'firestore.rules', content: rules }] },
  });
  if (rs.status !== 200) {
    throw new Error(`Erreur création ruleset: ${rs.status} ${JSON.stringify(rs.data)}`);
  }
  const rulesetName = rs.data.name;
  console.log(`  ✅ Ruleset créé: ${rulesetName.split('/').pop()}`);

  // Step 3: update the release to point to the new ruleset
  if (rel.status === 200 && rel.data.name) {
    const releaseName = rel.data.name;
    const relUpdate = await request(
      'PATCH',
      `https://firebaserules.googleapis.com/v1/${releaseName}?name=${releaseName}`,
      { name: releaseName, rulesetName }
    );
    if (relUpdate.status !== 200) {
      throw new Error(`Erreur mise à jour release: ${relUpdate.status}`);
    }
    console.log('  ✅ Règles Firestore déployées !');
  } else {
    // Create a new release
    const relCreate = await request(
      'POST',
      `https://firebaserules.googleapis.com/v1/projects/${projectId}/releases`,
      { name: `projects/${projectId}/releases/cloud.firestore`, rulesetName }
    );
    if (relCreate.status !== 200) {
      throw new Error(`Erreur création release: ${relCreate.status}`);
    }
    console.log('  ✅ Règles Firestore déployées (nouvelle release) !');
  }
}

async function enableAuthProvider(projectId) {
  console.log('  → Configuration de Firebase Auth...');

  // Get current config
  const config = await request(
    'GET',
    `https://identitytoolkit.googleapis.com/v2/projects/${projectId}/config`
  );

  if (config.status === 404) {
    console.log('  ⚠  Identity Toolkit API non activée. Activez-la depuis la console Google Cloud.');
    return;
  }

  // Enable email/password
  const updated = await request(
    'PATCH',
    `https://identitytoolkit.googleapis.com/v2/projects/${projectId}/config?updateMask=signIn.email`,
    {
      signIn: {
        email: { enabled: true, passwordRequired: true },
      },
    }
  );

  if (updated.status === 200) {
    console.log('  ✅ Auth Email/Mot de passe activé !');
  } else {
    console.log(`  ⚠  Erreur activation Auth: ${updated.status}`);
  }
}

async function deployStorageRules(projectId) {
  console.log('  → Déploiement des règles Storage...');
  const rules = fs.readFileSync(STORAGE_RULES_PATH, 'utf-8');

  const rs = await request('POST', `https://firebaserules.googleapis.com/v1/projects/${projectId}/rulesets`, {
    source: { files: [{ name: 'storage.rules', content: rules }] },
  });
  if (rs.status !== 200) {
    // Storage rules may not be needed if Storage isn't initialized
    console.log(`  ⚠  Storage rules non déployés (${rs.status})`);
    return;
  }
  const rulesetName = rs.data.name;

  // Get or create release
  const rel = await request(
    'GET',
    `https://firebaserules.googleapis.com/v1/projects/${projectId}/releases/firebase.storage`
  );
  if (rel.status === 200 && rel.data.name) {
    await request(
      'PATCH',
      `https://firebaserules.googleapis.com/v1/${rel.data.name}?name=${rel.data.name}`,
      { name: rel.data.name, rulesetName }
    );
  } else {
    await request(
      'POST',
      `https://firebaserules.googleapis.com/v1/projects/${projectId}/releases`,
      { name: `projects/${projectId}/releases/firebase.storage`, rulesetName }
    );
  }
  console.log('  ✅ Règles Storage déployées !');
}

async function main() {
  console.log('\n🔥  Déploiement Firebase\n');

  if (!fs.existsSync(SERVICE_ACCOUNT_PATH)) {
    console.error('❌ Service account introuvable :', SERVICE_ACCOUNT_PATH);
    console.error('   Téléchargez-le depuis Firebase Console > Project Settings > Service Accounts.');
    process.exit(1);
  }

  const projectId = getProjectId();
  console.log(`📦  Projet : ${projectId}\n`);

  try {
    globalToken = await getAuthToken();
    console.log('🔑  Authentifié\n');
  } catch (err) {
    console.error('❌ Erreur auth :', err.message);
    console.error('   Vérifiez que le service account a les rôles Firebase Admin.');
    process.exit(1);
  }

  try {
    await deployFirestoreRules(projectId);
  } catch (err) {
    console.error(`  ❌ Firestore rules: ${err.message}`);
  }

  try {
    await enableAuthProvider(projectId);
  } catch (err) {
    console.error(`  ❌ Auth: ${err.message}`);
  }

  try {
    await deployStorageRules(projectId);
  } catch (err) {
    console.error(`  ❌ Storage rules: ${err.message}`);
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✨  Déploiement terminé !');
  console.log('📋  Prochaines étapes :');
  console.log('   1. Vérifier la console Firebase : https://console.firebase.google.com');
  console.log('   2. Activer les providers Auth supplémentaires (Google, Apple) si besoin');
  console.log('   3. Lancer les seeders : node scripts/seed-data.js');
  console.log('   4. Lancer EAS Update : eas update --branch production --message "Initial deploy"');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

main().catch(console.error);
