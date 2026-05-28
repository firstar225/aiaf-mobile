/**
 * Seed AIAF Firestore with comprehensive test data
 *
 * Usage:
 *   1. Create a Firebase service account (Project settings > Service accounts > Generate key)
 *   2. Save the JSON key file as scripts/serviceAccountKey.json (already .gitignored)
 *   3. Run: node scripts/seed-data.js
 *
 * Requires: npm install firebase-admin
 */

const admin = require('firebase-admin');
const path = require('path');

const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();
const Timestamp = admin.firestore.Timestamp;

const now = Timestamp.now();
const daysAgo = (n) => new Timestamp(now.seconds - n * 86400, 0);

// ============================================================
// DATA
// ============================================================

const USERS = [
  {
    firstName: 'Koffi', lastName: 'Koné', email: 'koffi.kone@email.com',
    phone: '+2250102030401', country: "Côte d'Ivoire", city: 'Abidjan',
    isVerified: true, pushToken: 'fcm-token-1',
    preferences: { notifications: true, categories: { reservation: true, project: true, newOffer: true, payment: true, documents: true, promo: false }, langue: 'fr', biometric: true },
    stats: { totalReservations: 2, totalSubscriptions: 1 },
    createdAt: daysAgo(30), lastLoginAt: daysAgo(1),
  },
  {
    firstName: 'Aminata', lastName: 'Diallo', email: 'aminata.diallo@email.com',
    phone: '+2250102030402', country: "Côte d'Ivoire", city: 'Abidjan',
    isVerified: true, pushToken: 'fcm-token-2',
    preferences: { notifications: true, categories: { reservation: true, project: true, newOffer: true, payment: true, documents: true, promo: true }, langue: 'fr', biometric: false },
    stats: { totalReservations: 1, totalSubscriptions: 2 },
    createdAt: daysAgo(20), lastLoginAt: daysAgo(2),
  },
  {
    firstName: 'Jean', lastName: 'Brou', email: 'jean.brou@email.com',
    phone: '+2250102030403', country: "Côte d'Ivoire", city: 'Grand-Bassam',
    isVerified: false,
    preferences: { notifications: true, categories: { reservation: true, project: false, newOffer: true, payment: true, documents: false, promo: false }, langue: 'fr', biometric: false },
    stats: { totalReservations: 0, totalSubscriptions: 0 },
    createdAt: daysAgo(5), lastLoginAt: daysAgo(5),
  },
];

const SERVICES = [
  {
    title: 'Aménagement Foncier', category: 'amenagement_foncier', icon: 'map-outline',
    shortDescription: 'Lotissement et parcellisation, topographie et bornage, procédures villageoises',
    description: "Service complet d'aménagement foncier couvrant toutes les étapes de la viabilisation de vos terrains.",
    isQuoteRequired: true,
    subServices: [
      { title: 'Lotissement et parcellisation', description: 'Découpage et aménagement de terrains en lots viabilisés' },
      { title: 'Topographie et bornage', description: 'Relevés topographiques précis et délimitation de propriétés' },
      { title: 'Procédures villageoises', description: 'Accompagnement dans les procédures ADU, Cococo, PV' },
    ],
    order: 1,
  },
  {
    title: 'Promotion Immobilière', category: 'promotion_immobiliere', icon: 'business-outline',
    shortDescription: 'Vente de terrains sécurisés, maisons/villas, appartements',
    description: "Large gamme de biens immobiliers sécurisés dans les meilleures zones de Côte d'Ivoire.",
    price: 'Sur devis',
    subServices: [
      { title: 'Vente de terrains sécurisés', description: 'Terrains avec titre foncier' },
      { title: 'Vente de maisons / villas', description: 'Maisons et villas modernes clé en main' },
      { title: "Vente d'appartements", description: 'Appartements haut standing' },
    ],
    order: 2,
  },
  {
    title: 'Construction & BTP', category: 'construction_btp', icon: 'construct-outline',
    shortDescription: 'Construction clé en main, rénovation/réhabilitation, maîtrise d\'ouvrage déléguée',
    description: 'Expertise en construction neuve et rénovation avec un suivi rigoureux de A à Z.',
    price: 'Sur devis',
    subServices: [
      { title: 'Construction clé en main', description: 'De la fondation à la remise des clés' },
      { title: 'Rénovation et réhabilitation', description: 'Remise à neuf de biens existants' },
      { title: "Maîtrise d'ouvrage déléguée", description: 'Pilotage technique de vos projets' },
    ],
    order: 3,
  },
  {
    title: 'Services Fonciers & Juridiques', category: 'services_fonciers', icon: 'document-text-outline',
    shortDescription: "Titre Foncier (TF, CF, ACD), due diligence, intermédiation et négociation",
    description: 'Accompagnement juridique complet pour sécuriser vos transactions foncières.',
    isQuoteRequired: true,
    subServices: [
      { title: "Aide à l'obtention de Titre Foncier", description: 'TF, CF, ACD' },
      { title: 'Due diligence foncière', description: 'Vérification complète de la situation foncière' },
      { title: 'Intermédiation et négociation', description: 'Accompagnement dans vos transactions' },
    ],
    order: 4,
  },
  {
    title: 'Digital & Conseils', category: 'digital_conseils', icon: 'trending-up-outline',
    shortDescription: 'Conseil en investissement immobilier, gestion de patrimoine, études de faisabilité',
    description: 'Conseils stratégiques pour optimiser vos investissements immobiliers.',
    price: 'Sur devis',
    subServices: [
      { title: 'Conseil en investissement immobilier', description: "Stratégie d'investissement sur-mesure" },
      { title: 'Gestion de patrimoine immobilier', description: 'Optimisation et valorisation' },
      { title: 'Études de faisabilité', description: 'Analyses techniques et financières' },
    ],
    order: 5,
  },
  {
    title: 'Gestion Locative', category: 'gestion_locative', icon: 'home-outline',
    shortDescription: 'Gestion de biens locatifs, syndic de copropriété, entretien et maintenance',
    description: 'Gestion professionnelle de vos biens locatifs pour un rendement optimal.',
    price: 'À partir de 8% du loyer',
    subServices: [
      { title: 'Gestion de biens locatifs', description: 'Recherche locataires, encaissements' },
      { title: 'Syndic de copropriété', description: 'Gestion complète des copropriétés' },
      { title: 'Entretien et maintenance', description: 'Service après-vente' },
    ],
    order: 6,
  },
];

const OFFERS = [
  {
    title: 'Terrain résidentiel – Angré', type: 'terrain', status: 'disponible',
    price: 15000000, surface: 300,
    location: { city: 'Abidjan', commune: 'Cocody', quartier: 'Angré', coordinates: { lat: 5.35, lng: -3.98 } },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef'],
    description: "Magnifique terrain viabilisé situé dans le quartier résidentiel d'Angré, l'un des quartiers les plus prisés de Cocody. Proche de toutes les commodités (écoles, supermarchés, centres de santé).",
    features: ['Titre foncier', 'Viabilisé', 'Clôturé', 'Accès eau', 'Électricité', 'Voirie bitumée'],
    documents: [{ name: 'Titre foncier', type: 'titre_foncier', url: '#', isPublic: true, uploadedAt: now }],
    isNew: true, isFeatured: true,
  },
  {
    title: 'Villa moderne – Riviera 3', type: 'villa', status: 'disponible',
    price: 65000000, surface: 450,
    location: { city: 'Abidjan', commune: 'Cocody', quartier: 'Riviera 3', coordinates: { lat: 5.34, lng: -3.97 } },
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'],
    description: 'Superbe villa avec piscine, jardin tropical et finitions haut de gamme. 4 chambres, salon double, cuisine équipée, terrasse aménagée.',
    features: ['Titre foncier', 'Piscine', 'Jardin', 'Garage', 'Climatisation', 'Cuisine équipée'],
    documents: [],
    isNew: false, isFeatured: true,
  },
  {
    title: 'Appartement 3 pièces – Plateau', type: 'appartement', status: 'disponible',
    price: 35000000, surface: 120,
    location: { city: 'Abidjan', commune: 'Plateau', quartier: 'Centre-ville', coordinates: { lat: 5.32, lng: -4.02 } },
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267'],
    description: "Appartement lumineux au cœur du Plateau avec vue imprenable sur la lagune. Séjour traversant, 2 chambres, cuisine américaine équipée.",
    features: ['Vue lagune', 'Climatisation', 'Parking', 'Cuisine équipée', 'Sécurité'],
    documents: [],
    isNew: false, isFeatured: false,
  },
  {
    title: 'Terrain agricole – Dabou', type: 'agricole', status: 'disponible',
    price: 8000000, surface: 5000,
    location: { city: 'Dabou', commune: 'Dabou', quartier: 'Zone rurale', coordinates: { lat: 5.32, lng: -4.38 } },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef'],
    description: "Terrain agricole fertile avec accès à l'eau. Idéal pour plantations vivrières et industrielles.",
    features: ['Accès eau', 'Route bitumée', 'Sol fertile', 'Borné'],
    documents: [{ name: 'Plan parcellaire', type: 'plan', url: '#', isPublic: true, uploadedAt: now }],
    isNew: true, isFeatured: false,
  },
  {
    title: 'Local commercial – Treichville', type: 'commercial', status: 'disponible',
    price: 25000000, surface: 80,
    location: { city: 'Abidjan', commune: 'Treichville', quartier: 'Zone industrielle', coordinates: { lat: 5.30, lng: -4.01 } },
    images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d'],
    description: 'Local commercial en plein centre de Treichville. Fort passage, vitrine sur rue principale.',
    features: ['Vitrine', 'Climatisation', 'Sanitaires', 'Électricité triphasée'],
    documents: [],
    isNew: false, isFeatured: true,
  },
];

const PROJECTS = [
  {
    title: 'Lotissement Les Cocotiers', category: 'lotissement', status: 'ouvert_souscription',
    description: "Un lotissement moderne de 200 parcelles viabilisées à Grand-Bassam, à quelques minutes de la plage et des commodités. Chaque parcelle dispose d'un titre foncier individuel.",
    location: 'Grand-Bassam', totalArea: 50000, totalUnits: 200, availableUnits: 45,
    progressPercent: 65, minInvestment: 5000000,
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6'],
    gallery: [],
    documents: [{ name: 'Permis de lotir', type: 'permis', url: '#', isPublic: true, uploadedAt: daysAgo(90) }],
    features: ['Titre foncier individuel', 'Viabilisé', 'Voirie bitumée', 'Eau potable', 'Électricité', 'Proximité plage'],
    subscribers: 155,
    updates: [
      { date: daysAgo(7), title: 'Avancement des travaux de viabilisation', description: "65% des lots sont déjà viabilisés.", photos: [] },
      { date: daysAgo(30), title: 'Début des travaux de terrassement', description: 'Terrassement des 200 parcelles en cours.', photos: [] },
      { date: daysAgo(90), title: "Obtention du permis de lotir", description: 'Permis N°2026/PL/012 obtenu.', photos: [] },
    ],
  },
  {
    title: "Résidence Les Jardins d'Abidjan", category: 'construction', status: 'en_cours',
    description: "Résidence haut standing de 48 appartements à Cocody. Piscine, salle de sport, jardin tropical, parking sécurisé, groupe électrogène.",
    location: 'Cocody, Abidjan', totalArea: 15000, totalUnits: 48, availableUnits: 12,
    progressPercent: 40, minInvestment: 25000000,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'],
    gallery: [],
    documents: [],
    features: ['Piscine', 'Salle de sport', 'Parking', 'Sécurité 24h', 'Groupe électrogène', 'Jardin tropical'],
    subscribers: 36,
    updates: [
      { date: daysAgo(10), title: 'Finition du gros œuvre', description: "Le gros œuvre est achevé à 80%.", photos: [] },
      { date: daysAgo(25), title: 'Début des travaux de plomberie', description: "Réseaux d'eau et d'électricité en cours.", photos: [] },
    ],
  },
  {
    title: "Village des Artisans – Yamoussoukro", category: 'btp', status: 'a_venir',
    description: "Un concept unique de village artisanal à Yamoussoukro. 300 ateliers-boutiques avec logement intégré, espaces verts et parking.",
    location: 'Yamoussoukro', totalArea: 100000, totalUnits: 300, availableUnits: 300,
    progressPercent: 0, minInvestment: 3000000,
    images: ['https://images.unsplash.com/photo-1572120360610-d5fb1a0e1b1b'],
    gallery: [],
    documents: [{ name: 'Étude de faisabilité', type: 'etude', url: '#', isPublic: false, uploadedAt: daysAgo(15) }],
    features: ['Atelier + boutique', 'Logement intégré', 'Parking', 'Espace vert', 'Accès route nationale'],
    subscribers: 0,
    updates: [],
  },
];

const NEWS = [
  {
    title: "AIAF obtient le prix du meilleur promoteur immobilier 2026",
    excerpt: "Lors de la cérémonie des Africa Real Estate Awards, AIAF SARL a été distinguée pour la qualité de ses réalisations.",
    content: "AIAF SARL a reçu le prix du meilleur promoteur immobilier de l'année 2026 lors de la cérémonie des Africa Real Estate Awards qui s'est tenue au Palais des Congrès d'Abidjan. Cette récompense vient saluer 15 années d'excellence dans le secteur immobilier ivoirien.",
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11',
    category: 'actualite', isPublished: true,
    publishedAt: daysAgo(3),
  },
  {
    title: "Lancement du lotissement Les Cocotiers à Grand-Bassam",
    excerpt: "200 parcelles viabilisées avec titre foncier individuel dès 5 000 000 FCFA.",
    content: "AIAF SARL lance officiellement la commercialisation du lotissement Les Cocotiers à Grand-Bassam. Ce projet d'envergure propose 200 parcelles viabilisées, chacune avec un titre foncier individuel. Les souscriptions sont ouvertes.",
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6',
    category: 'projet', isPublished: true,
    publishedAt: daysAgo(15),
  },
  {
    title: "Nouveau service : Conseil en investissement immobilier",
    excerpt: "AIAF propose désormais un accompagnement personnalisé pour vos investissements.",
    content: "Dans le cadre de l'extension de ses services, AIAF SARL lance son nouveau bureau de conseil en investissement immobilier. Nos experts vous accompagnent dans l'optimisation de votre patrimoine.",
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
    category: 'service', isPublished: true,
    publishedAt: daysAgo(30),
  },
];

// ============================================================
// SEED
// ============================================================

async function seed() {
  console.log('\n🌱  AIAF — Peuplement Firestore\n');

  // --- Services ---
  console.log('━━━ Services ━━━');
  const serviceIds = [];
  for (const s of SERVICES) {
    const ref = db.collection('services').doc();
    await ref.set({ ...s, createdAt: now });
    serviceIds.push(ref.id);
    console.log(`  ✅ ${s.title}`);
  }

  // --- Offers ---
  console.log('\n━━━ Offres ━━━');
  const offerIds = [];
  for (const o of OFFERS) {
    const ref = db.collection('offers').doc();
    await ref.set({ ...o, createdAt: now, updatedAt: now });
    offerIds.push(ref.id);
    console.log(`  ✅ ${o.title}`);
  }

  // --- Projects ---
  console.log('\n━━━ Projets ━━━');
  const projectIds = [];
  for (const p of PROJECTS) {
    const ref = db.collection('projects').doc();
    await ref.set({
      ...p,
      updates: p.updates.map(u => ({ ...u, date: u.date || now })),
      startDate: now,
      deliveryDate: Timestamp.fromDate(new Date('2026-12-31')),
      createdAt: now,
    });
    projectIds.push(ref.id);
    console.log(`  ✅ ${p.title}`);
  }

  // --- Users ---
  console.log('\n━━━ Utilisateurs ━━━');
  const userIds = [];
  for (const u of USERS) {
    const ref = db.collection('users').doc();
    await ref.set(u);
    userIds.push(ref.id);
    console.log(`  ✅ ${u.firstName} ${u.lastName} (${u.email})`);
  }

  // --- Reservations ---
  console.log('\n━━━ Réservations ━━━');
  const reservations = [
    {
      userId: userIds[0], offerId: offerIds[0],
      status: 'confirmee', fullName: 'Koffi Koné', phone: '+2250102030401', email: 'koffi.kone@email.com',
      profession: 'Commerçant', preferredVisitDate: daysAgo(-5), preferredVisitTime: '10:00',
      message: 'Intéressé par ce terrain pour construire ma villa.', paymentMode: 'virement',
      depositAmount: 1500000,
      createdAt: daysAgo(10), updatedAt: daysAgo(8), confirmedAt: daysAgo(8),
    },
    {
      userId: userIds[0], offerId: offerIds[1],
      status: 'en_attente', fullName: 'Koffi Koné', phone: '+2250102030401', email: 'koffi.kone@email.com',
      profession: 'Commerçant', preferredVisitDate: daysAgo(-3), preferredVisitTime: '14:00',
      paymentMode: 'orange_money', depositAmount: undefined,
      createdAt: daysAgo(3), updatedAt: daysAgo(3),
    },
    {
      userId: userIds[1], offerId: offerIds[2],
      status: 'visite_planifiee', fullName: 'Aminata Diallo', phone: '+2250102030402', email: 'aminata.diallo@email.com',
      profession: 'Avocate', preferredVisitDate: daysAgo(-1), preferredVisitTime: '09:00',
      message: 'Disponible le week-end pour la visite.', paymentMode: 'cash',
      depositAmount: undefined,
      createdAt: daysAgo(7), updatedAt: daysAgo(5),
    },
  ];
  for (const r of reservations) {
    const ref = db.collection('reservations').doc();
    await ref.set(r);
    console.log(`  ✅ ${r.fullName} → ${r.status}`);
  }

  // --- Subscriptions ---
  console.log('\n━━━ Souscriptions ━━━');
  const subscriptions = [
    {
      userId: userIds[0], projectId: projectIds[0],
      status: 'confirmee', unitsRequested: 2, preferredUnit: 'Lot A12',
      budget: 10000000, financingMode: 'paiement_echelonne',
      professionalInfo: { employer: 'Auto-entrepreneur', salary: 1500000 },
      message: 'Je souhaite investir dans deux parcelles.',
      documents: [],
      paymentSchedule: [
        { dueDate: daysAgo(-15), amount: 2000000, status: 'paye', paidAt: daysAgo(-15) },
        { dueDate: daysAgo(75), amount: 4000000, status: 'en_attente' },
        { dueDate: daysAgo(165), amount: 4000000, status: 'en_attente' },
      ],
      createdAt: daysAgo(20),
    },
    {
      userId: userIds[1], projectId: projectIds[0],
      status: 'confirmee', unitsRequested: 1, preferredUnit: 'Lot B07',
      budget: 5000000, financingMode: 'fonds_propres',
      documents: [],
      paymentSchedule: [
        { dueDate: daysAgo(-10), amount: 5000000, status: 'paye', paidAt: daysAgo(-10) },
      ],
      createdAt: daysAgo(12),
    },
    {
      userId: userIds[1], projectId: projectIds[1],
      status: 'en_attente', unitsRequested: 1,
      budget: 25000000, financingMode: 'credit_bancaire',
      professionalInfo: { employer: 'Cabinet Diallo & Associés', salary: 3500000 },
      documents: [],
      paymentSchedule: [],
      createdAt: daysAgo(5),
    },
  ];
  for (const s of subscriptions) {
    const ref = db.collection('subscriptions').doc();
    await ref.set(s);
    console.log(`  ✅ ${s.userId.slice(0, 8)}… → ${s.status}`);
  }

  // --- Custom Requests ---
  console.log('\n━━━ Demandes personnalisées ━━━');
  const customRequests = [
    {
      userId: userIds[0],
      requestType: 'construction', title: 'Construction villa R+1',
      description: "Je souhaite faire construire une villa R+1 de 4 pièces sur mon terrain à Angré.",
      location: 'Angré, Cocody', budget: { min: 40000000, max: 60000000, currency: 'FCFA' },
      timeline: '6-9 mois', contactPreference: 'whatsapp', availabilities: ['soir', 'weekend'],
      status: 'en_attente', createdAt: daysAgo(2),
    },
    {
      userId: userIds[1],
      requestType: 'renovation', title: 'Rénovation appartement Plateau',
      description: "Rénovation complète d'un appartement 3 pièces au Plateau : peinture, plomberie, électricité.",
      location: 'Plateau, Abidjan', budget: { min: 5000000, max: 10000000, currency: 'FCFA' },
      timeline: '2-3 mois', contactPreference: 'appel', availabilities: ['matin', 'midi'],
      status: 'en_cours', createdAt: daysAgo(14), assignedTo: 'Agent AIAF',
    },
  ];
  for (const c of customRequests) {
    const ref = db.collection('customRequests').doc();
    await ref.set(c);
    console.log(`  ✅ ${c.title}`);
  }

  // --- News ---
  console.log('\n━━━ Actualités ━━━');
  for (const n of NEWS) {
    const ref = db.collection('news').doc();
    await ref.set(n);
    console.log(`  ✅ ${n.title.slice(0, 50)}…`);
  }

  // --- Notifications ---
  console.log('\n━━━ Notifications ━━━');
  const notifications = [
    { userId: userIds[0], category: 'RESERVATION', title: 'Réservation confirmée', body: 'Votre visite pour le terrain à Angré est confirmée pour le 15 juin à 10h.', isRead: false, createdAt: daysAgo(1) },
    { userId: userIds[0], category: 'PROJECT_UPDATE', title: 'Avancement chantier', body: "Le lotissement Les Cocotiers est à 65% d'avancement.", isRead: false, createdAt: daysAgo(2) },
    { userId: userIds[0], category: 'NEW_OFFER', title: 'Nouvelle offre disponible', body: 'Un nouveau terrain est disponible à Bingerville.', isRead: true, createdAt: daysAgo(5) },
    { userId: userIds[1], category: 'PAYMENT', title: 'Paiement reçu', body: 'Votre paiement de 5 000 000 FCFA a bien été reçu.', isRead: false, createdAt: daysAgo(1) },
    { userId: userIds[1], category: 'PROJECT_UPDATE', title: 'Projet Les Cocotiers', body: "Nouvelle mise à jour disponible pour le lotissement.", isRead: false, createdAt: daysAgo(3) },
    { userId: userIds[1], category: 'PROMO', title: 'Offre spéciale', body: 'Profitez de -10% sur les frais de réservation jusqu\'au 30 juin.', isRead: true, createdAt: daysAgo(7) },
    { userId: userIds[2], category: 'NEW_OFFER', title: 'Bienvenue chez AIAF', body: 'Merci de votre inscription. Explorez nos offres et projets.', isRead: false, createdAt: now },
  ];
  for (const n of notifications) {
    const ref = db.collection('notifications').doc();
    await ref.set(n);
    console.log(`  ✅ ${n.title}`);
  }

  // --- Documents ---
  console.log('\n━━━ Documents ━━━');
  const documents = [
    { userId: userIds[0], name: 'Contrat de réservation – Angré', type: 'contrat', url: '#', size: 2350000, mimeType: 'application/pdf', uploadedAt: daysAgo(8) },
    { userId: userIds[0], name: "Reçu d'acompte – 500 000 FCFA", type: 'recu', url: '#', size: 800000, mimeType: 'application/pdf', uploadedAt: daysAgo(8) },
    { userId: userIds[0], name: 'Plan du lot – Les Cocotiers', type: 'plan', url: '#', size: 4100000, mimeType: 'application/pdf', uploadedAt: daysAgo(20) },
    { userId: userIds[1], name: 'Contrat de souscription – Les Cocotiers', type: 'contrat', url: '#', size: 3100000, mimeType: 'application/pdf', uploadedAt: daysAgo(12) },
    { userId: userIds[1], name: "Reçu d'acompte – 5 000 000 FCFA", type: 'recu', url: '#', size: 950000, mimeType: 'application/pdf', uploadedAt: daysAgo(10) },
    { userId: userIds[1], name: "Titre foncier – Lot B07", type: 'titre_foncier', url: '#', size: 1200000, mimeType: 'application/pdf', uploadedAt: daysAgo(10) },
  ];
  for (const d of documents) {
    const ref = db.collection('documents').doc();
    await ref.set(d);
    console.log(`  ✅ ${d.name.slice(0, 45)}…`);
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`✨  Peuplement terminé avec succès !`);
  console.log(`📦  ${SERVICES.length} services · ${OFFERS.length} offres · ${PROJECTS.length} projets`);
  console.log(`👤  ${USERS.length} utilisateurs · ${reservations.length} réservations · ${subscriptions.length} souscriptions`);
  console.log(`📰  ${NEWS.length} actualités · ${notifications.length} notifications · ${documents.length} documents`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

seed().catch((err) => {
  console.error('\n❌ Erreur :', err);
  process.exit(1);
});
