/**
 * Script de peuplement des données de test AIAF
 * 
 * Utilisation :
 * 1. Copier ce fichier dans un projet Node.js avec firebase-admin
 * 2. Configurer les credentials Firebase
 * 3. Exécuter : node seed-data.js
 */

const admin = require('firebase-admin');
const serviceAccount = require('./path/to/serviceAccountKey.json');

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();
const Timestamp = admin.firestore.Timestamp;

const seedData = {
  services: [
    {
      title: 'Aménagement Foncier',
      category: 'amenagement_foncier',
      icon: 'map-outline',
      shortDescription: 'Lotissement et parcellisation, topographie et bornage, procédures villageoises',
      description: 'Service complet d\'aménagement foncier couvrant toutes les étapes de la viabilisation de vos terrains.',
      isQuoteRequired: true,
      subServices: [
        { title: 'Lotissement et parcellisation', description: 'Découpage et aménagement de terrains en lots viabilisés' },
        { title: 'Topographie et bornage', description: 'Relevés topographiques précis et délimitation de propriétés' },
        { title: 'Procédures villageoises', description: 'Accompagnement dans les procédures ADU, Cococo, PV' },
      ],
      order: 1,
    },
    {
      title: 'Promotion Immobilière',
      category: 'promotion_immobiliere',
      icon: 'business-outline',
      shortDescription: 'Vente de terrains sécurisés, maisons/villas, appartements',
      description: 'Large gamme de biens immobiliers sécurisés dans les meilleures zones de Côte d\'Ivoire.',
      price: 'Sur devis',
      subServices: [
        { title: 'Vente de terrains sécurisés', description: 'Terrains avec titre foncier' },
        { title: 'Vente de maisons / villas', description: 'Maisons et villas modernes clé en main' },
        { title: 'Vente d\'appartements', description: 'Appartements haut standing' },
      ],
      order: 2,
    },
    {
      title: 'Construction & BTP',
      category: 'construction_btp',
      icon: 'construct-outline',
      shortDescription: 'Construction clé en main, rénovation/réhabilitation, maîtrise d\'ouvrage déléguée',
      description: 'Expertise en construction neuve et rénovation avec un suivi rigoureux de A à Z.',
      price: 'Sur devis',
      subServices: [
        { title: 'Construction clé en main', description: 'De la fondation à la remise des clés' },
        { title: 'Rénovation et réhabilitation', description: 'Remise à neuf de biens existants' },
        { title: 'Maîtrise d\'ouvrage déléguée', description: 'Pilotage technique de vos projets' },
      ],
      order: 3,
    },
    {
      title: 'Services Fonciers & Juridiques',
      category: 'services_fonciers',
      icon: 'document-text-outline',
      shortDescription: 'Titre Foncier (TF, CF, ACD), due diligence, intermédiation et négociation',
      description: 'Accompagnement juridique complet pour sécuriser vos transactions foncières.',
      isQuoteRequired: true,
      subServices: [
        { title: 'Aide à l\'obtention de Titre Foncier', description: 'TF, CF, ACD' },
        { title: 'Due diligence foncière', description: 'Vérification complète de la situation foncière' },
        { title: 'Intermédiation et négociation', description: 'Accompagnement dans vos transactions' },
      ],
      order: 4,
    },
    {
      title: 'Digital & Conseils',
      category: 'digital_conseils',
      icon: 'trending-up-outline',
      shortDescription: 'Conseil en investissement immobilier, gestion de patrimoine, études de faisabilité',
      description: 'Conseils stratégiques pour optimiser vos investissements immobiliers.',
      price: 'Sur devis',
      subServices: [
        { title: 'Conseil en investissement immobilier', description: 'Stratégie d\'investissement sur-mesure' },
        { title: 'Gestion de patrimoine immobilier', description: 'Optimisation et valorisation' },
        { title: 'Études de faisabilité', description: 'Analyses techniques et financières' },
      ],
      order: 5,
    },
    {
      title: 'Gestion Locative',
      category: 'gestion_locative',
      icon: 'home-outline',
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
  ],

  offers: [
    {
      title: 'Terrain résidentiel – Angré',
      type: 'terrain',
      status: 'disponible',
      price: 15000000,
      surface: 300,
      location: {
        city: 'Abidjan',
        commune: 'Cocody',
        quartier: 'Angré',
        coordinates: { lat: 5.35, lng: -3.98 },
      },
      images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef'],
      description: 'Magnifique terrain viabilisé dans le quartier résidentiel d\'Angré. Proche de toutes les commodités (écoles, supermarchés, centres de santé). Accès facilité par la nouvelle voie de contournement.',
      features: ['Titre foncier', 'Viabilisé', 'Clôturé', 'Accès eau', 'Électricité'],
      isNew: true,
      isFeatured: true,
    },
    {
      title: 'Villa moderne – Riviera 3',
      type: 'villa',
      status: 'disponible',
      price: 65000000,
      surface: 450,
      location: {
        city: 'Abidjan',
        commune: 'Cocody',
        quartier: 'Riviera 3',
        coordinates: { lat: 5.34, lng: -3.97 },
      },
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'],
      description: 'Superbe villa avec piscine, jardin tropical et finitions haut de gamme. 4 chambres, salon double, cuisine équipée, terrasse.',
      features: ['Titre foncier', 'Piscine', 'Jardin', 'Garage', 'Climatisation'],
      isNew: false,
      isFeatured: true,
    },
    {
      title: 'Appartement 3 pièces – Plateau',
      type: 'appartement',
      status: 'disponible',
      price: 35000000,
      surface: 120,
      location: {
        city: 'Abidjan',
        commune: 'Plateau',
        quartier: 'Centre-ville',
        coordinates: { lat: 5.32, lng: -4.02 },
      },
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267'],
      description: 'Appartement lumineux au cœur du Plateau avec vue imprenable sur la lagune. Séjour traversant, 2 chambres, cuisine américaine.',
      features: ['Vue lagune', 'Climatisation', 'Parking', 'Cuisine équipée'],
      isNew: false,
      isFeatured: false,
    },
    {
      title: 'Terrain agricole – Dabou',
      type: 'agricole',
      status: 'disponible',
      price: 8000000,
      surface: 5000,
      location: {
        city: 'Dabou',
        commune: 'Dabou',
        quartier: 'Zone rurale',
        coordinates: { lat: 5.32, lng: -4.38 },
      },
      images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef'],
      description: 'Terrain agricole fertile avec accès à l\'eau. Idéal pour plantations vivrières et industrielles.',
      features: ['Accès eau', 'Route bitumée', 'Sol fertile'],
      isNew: true,
      isFeatured: false,
    },
    {
      title: 'Local commercial – Treichville',
      type: 'commercial',
      status: 'disponible',
      price: 25000000,
      surface: 80,
      location: {
        city: 'Abidjan',
        commune: 'Treichville',
        quartier: 'Zone industrielle',
        coordinates: { lat: 5.30, lng: -4.01 },
      },
      images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d'],
      description: 'Local commercial en plein centre de Treichville. Fort passage, vitrine sur rue principale.',
      features: ['Vitrine', 'Climatisation', 'Sanitaires', 'Électricité triphasée'],
      isNew: false,
      isFeatured: true,
    },
  ],

  projects: [
    {
      title: 'Lotissement Les Cocotiers',
      category: 'lotissement',
      status: 'ouvert_souscription',
      description: 'Un lotissement moderne de 200 parcelles viabilisées à Grand-Bassam, à quelques minutes de la plage et des commodités. Chaque parcelle dispose d\'un titre foncier individuel.',
      location: 'Grand-Bassam',
      totalArea: 50000,
      totalUnits: 200,
      availableUnits: 45,
      progressPercent: 65,
      minInvestment: 5000000,
      images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6'],
      features: ['Titre foncier individuel', 'Viabilisé', 'Voirie bitumée', 'Eau potable', 'Électricité'],
      subscribers: 155,
      updates: [
        { title: 'Avancement des travaux de viabilisation', description: '65% des lots sont déjà viabilisés.' },
        { title: 'Début des travaux de terrassement', description: 'Terrassement des 200 parcelles en cours.' },
        { title: 'Obtention du permis de lotir', description: 'Permis N°2026/PL/012 obtenu.' },
      ],
    },
    {
      title: 'Résidence Les Jardins d\'Abidjan',
      category: 'construction',
      status: 'en_cours',
      description: 'Résidence haut standing de 48 appartements à Cocody. Piscine, salle de sport, jardin tropical, parking sécurisé.',
      location: 'Cocody, Abidjan',
      totalArea: 15000,
      totalUnits: 48,
      availableUnits: 12,
      progressPercent: 40,
      minInvestment: 25000000,
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'],
      features: ['Piscine', 'Salle de sport', 'Parking', 'Sécurité 24h', 'Groupe électrogène'],
      subscribers: 36,
      updates: [
        { title: 'Finition du gros œuvre', description: 'Le gros œuvre est achevé à 80%.' },
        { title: 'Début des travaux de plomberie', description: 'Réseaux d\'eau et d\'électricité en cours.' },
      ],
    },
    {
      title: 'Village des Artisans',
      category: 'btp',
      status: 'a_venir',
      description: 'Un concept unique de village artisanal à Yamoussoukro. 300 ateliers-boutiques avec logement intégré.',
      location: 'Yamoussoukro',
      totalArea: 100000,
      totalUnits: 300,
      availableUnits: 300,
      progressPercent: 0,
      minInvestment: 3000000,
      images: ['https://images.unsplash.com/photo-1572120360610-d5fb1a0e1b1b'],
      features: ['Atelier + boutique', 'Logement intégré', 'Parking', 'Espace vert'],
      subscribers: 0,
      updates: [],
    },
  ],
};

async function seed() {
  console.log('🌱 Début du peuplement des données AIAF...\n');

  // Services
  for (const service of seedData.services) {
    const ref = db.collection('services').doc();
    await ref.set({ ...service, createdAt: Timestamp.now() });
    console.log(`✅ Service: ${service.title}`);
  }

  // Offres
  for (const offer of seedData.offers) {
    const ref = db.collection('offers').doc();
    await ref.set({ ...offer, createdAt: Timestamp.now(), updatedAt: Timestamp.now() });
    console.log(`✅ Offre: ${offer.title}`);
  }

  // Projets
  for (const project of seedData.projects) {
    const ref = db.collection('projects').doc();
    const updates = project.updates.map(u => ({
      ...u,
      date: Timestamp.now(),
      photos: [],
    }));
    await ref.set({
      ...project,
      updates,
      startDate: Timestamp.now(),
      deliveryDate: Timestamp.fromDate(new Date('2026-12-31')),
      createdAt: Timestamp.now(),
    });
    console.log(`✅ Projet: ${project.title}`);
  }

  console.log('\n✨ Peuplement terminé avec succès !');
}

seed().catch(console.error);
