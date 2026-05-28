export const API_ENDPOINTS = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.aiaf.ci/v1',
  WHATSAPP_NUMBER: process.env.EXPO_PUBLIC_WHATSAPP || '+2250102030405',
  PHONE_NUMBER: process.env.EXPO_PUBLIC_PHONE || '+2252722234567',
  EMAIL: 'contact@aiaf.ci',
  WEBSITE: 'https://aiaf.ci',
};

export const FIREBASE_CONFIG = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
};

export const FIRESTORE_COLLECTIONS = {
  USERS: 'users',
  OFFERS: 'offers',
  PROJECTS: 'projects',
  RESERVATIONS: 'reservations',
  SUBSCRIPTIONS: 'subscriptions',
  CUSTOM_REQUESTS: 'customRequests',
  SERVICES: 'services',
  NEWS: 'news',
  NOTIFICATIONS: 'notifications',
  DOCUMENTS: 'documents',
};

export const NOTIFICATION_CATEGORIES = {
  RESERVATION: 'Réservations',
  PROJECT_UPDATE: 'Projets',
  NEW_OFFER: 'Nouvelles offres',
  PAYMENT: 'Paiements',
  DOCUMENTS: 'Documents',
  PROMO: 'Actualités & Promotions',
} as const;
