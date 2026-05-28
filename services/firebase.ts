import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { initializeFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getAnalytics, Analytics, isSupported } from 'firebase/analytics';
import { getMessaging, Messaging, isSupported as isMessagingSupported } from 'firebase/messaging';
import { FIREBASE_CONFIG } from '../constants/config';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let analytics: Analytics | null = null;
let messaging: Messaging | null = null;

export function initializeFirebaseApp() {
  if (app) return { app, auth, firestore, storage, analytics, messaging };

  app = initializeApp(FIREBASE_CONFIG);
  auth = getAuth(app);
  firestore = initializeFirestore(app, {
    experimentalForceLongPolling: true,
  });
  storage = getStorage(app);

  isSupported().then((yes) => {
    if (yes && app) analytics = getAnalytics(app);
  });

  if (typeof window !== 'undefined') {
    isMessagingSupported().then((yes) => {
      if (yes && app) messaging = getMessaging(app);
    });
  }

  console.log('[Firebase] Initialisé avec succès');
  return { app, auth, firestore, storage, analytics, messaging };
}

export function getFirebaseApp() {
  if (!app) return initializeFirebaseApp();
  return { app, auth, firestore, storage, analytics, messaging };
}

export { app, auth, firestore, storage, analytics, messaging };
