import { getFirebaseApp } from './firebase';
import { GoogleAuthProvider, OAuthProvider, signInWithCredential } from 'firebase/auth';
import { firestoreService } from './firestore';
import { User } from '../types';
import { Timestamp } from 'firebase/firestore';
import * as WebBrowser from 'expo-web-browser';
import * as Crypto from 'expo-crypto';

WebBrowser.maybeCompleteAuthSession();

export const socialAuthService = {
  async signInWithGoogle(): Promise<User | null> {
    try {
      const { auth } = getFirebaseApp();
      if (!auth) throw new Error('Auth non initialisé');

      const provider = new GoogleAuthProvider();
      provider.addScope('email');
      provider.addScope('profile');
      provider.setCustomParameters({ prompt: 'select_account' });

      const { signInWithPopup } = await import('firebase/auth');
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      return await createOrUpdateUser(firebaseUser);
    } catch (error: any) {
      if (error.code === 'auth/popup-blocked') {
        throw new Error('La fenêtre de connexion a été bloquée. Veuillez autoriser les popups.');
      }
      console.error('[SocialAuth] Google Sign-In error:', error);
      throw new Error('Erreur lors de la connexion Google');
    }
  },

  async signInWithApple(): Promise<User | null> {
    try {
      const { auth } = getFirebaseApp();
      if (!auth) throw new Error('Auth non initialisé');

      const provider = new OAuthProvider('apple.com');
      provider.addScope('email');
      provider.addScope('name');

      const nonce = Crypto.randomUUID();
      provider.setCustomParameters({ nonce });

      const { signInWithPopup } = await import('firebase/auth');
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      return await createOrUpdateUser(firebaseUser);
    } catch (error: any) {
      if (error.code === 'auth/popup-blocked') {
        throw new Error('La fenêtre de connexion a été bloquée.');
      }
      console.error('[SocialAuth] Apple Sign-In error:', error);
      throw new Error('Erreur lors de la connexion Apple');
    }
  },
};

async function createOrUpdateUser(firebaseUser: any): Promise<User> {
  const existingUser = await firestoreService.get<User>('users', firebaseUser.uid);

  if (existingUser) {
    await firestoreService.update('users', firebaseUser.uid, {
      lastLoginAt: Timestamp.now(),
    });
    return { ...existingUser, lastLoginAt: Timestamp.now() };
  }

  const newUser: User = {
    id: firebaseUser.uid,
    firstName: firebaseUser.displayName?.split(' ')[0] || '',
    lastName: firebaseUser.displayName?.split(' ').slice(1).join(' ') || '',
    email: firebaseUser.email || '',
    phone: firebaseUser.phoneNumber || '',
    profilePhoto: firebaseUser.photoURL || undefined,
    country: 'Côte d\'Ivoire',
    isVerified: firebaseUser.emailVerified,
    createdAt: Timestamp.now(),
    lastLoginAt: Timestamp.now(),
    preferences: {
      notifications: true,
      categories: {
        reservation: true,
        project: true,
        newOffer: true,
        payment: true,
        documents: true,
        promo: false,
      },
      langue: 'fr',
      biometric: false,
    },
    stats: { totalReservations: 0, totalSubscriptions: 0 },
  };

  await firestoreService.set('users', firebaseUser.uid, newUser as any);
  return newUser;
}
