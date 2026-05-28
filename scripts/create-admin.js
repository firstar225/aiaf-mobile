/**
 * Crée un utilisateur admin Firebase + lui attribue le custom claim isAdmin=true
 *
 * Usage :
 *   1. Sauvegarder la clé service account Firebase dans scripts/serviceAccountKey.json
 *   2. node scripts/create-admin.js
 *
 * Le custom claim isAdmin est requis par les règles Firestore pour
 * autoriser l'écriture sur les collections offres, projets, services, etc.
 */

const admin = require('firebase-admin');
const path = require('path');
const readline = require('readline');

const SERVICE_ACCOUNT_PATH = path.join(__dirname, 'serviceAccountKey.json');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

async function main() {
  console.log('\n🔐  Création d\'un administrateur Firebase\n');

  let serviceAccount;
  try {
    serviceAccount = require(SERVICE_ACCOUNT_PATH);
  } catch {
    console.error('❌ Service account introuvable :', SERVICE_ACCOUNT_PATH);
    console.error('   Téléchargez-le depuis Firebase Console > Project Settings > Service Accounts');
    process.exit(1);
  }

  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

  const email = await ask('📧 Email de l\'admin : ');
  if (!email || !email.includes('@')) {
    console.error('❌ Email invalide');
    process.exit(1);
  }

  const password = await ask('🔑 Mot de passe (min 6 car.) : ');
  if (!password || password.length < 6) {
    console.error('❌ Mot de passe trop court (min 6 caractères)');
    process.exit(1);
  }

  const displayName = await ask('👤 Nom d\'affichage (optionnel) : ');

  rl.close();

  try {
    // Créer l'utilisateur dans Firebase Auth
    const user = await admin.auth().createUser({
      email,
      password,
      displayName: displayName || email.split('@')[0],
      emailVerified: true,
    });
    console.log(`\n✅ Utilisateur créé : ${user.email} (${user.uid})`);

    // Lui attribuer le custom claim isAdmin
    await admin.auth().setCustomUserClaims(user.uid, { isAdmin: true });
    console.log('✅ Custom claim isAdmin=true attribué');

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔐  Admin Firebase prêt !');
    console.log(`📧 ${email}`);
    console.log(`🔑 ${'•'.repeat(password.length)}`);
    console.log('📋 Vous pouvez maintenant vous connecter depuis l\'app mobile');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  } catch (err) {
    if (err.code === 'auth/email-already-exists') {
      console.log('\n⚠️  Cet email existe déjà.');
      const setAdmin = await new Promise((resolve) => {
        rl.question('Lui attribuer le claim isAdmin ? (o/N) ', (a) => {
          resolve(a.toLowerCase() === 'o');
          rl.close();
        });
      });
      if (setAdmin) {
        const user = await admin.auth().getUserByEmail(email);
        await admin.auth().setCustomUserClaims(user.uid, { isAdmin: true });
        console.log('✅ Custom claim isAdmin=true attribué à', email);
      }
    } else {
      console.error('❌ Erreur :', err.message);
    }
  }
}

main().catch(console.error);
