import { getFirebaseApp } from './firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  PhoneAuthProvider,
  signInWithCredential,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { firestoreService } from './firestore';
import { RegisterForm, LoginForm, User } from '../types';
import { Timestamp } from 'firebase/firestore';

export const authService = {
  async register(form: RegisterForm): Promise<FirebaseUser> {
    const { auth } = getFirebaseApp();
    if (!auth) throw new Error('Auth non initialisé');

    const { user } = await createUserWithEmailAndPassword(auth, form.email, form.password);
    await updateProfile(user, { displayName: `${form.firstName} ${form.lastName}` });
    await sendEmailVerification(user);

    const newUser: User = {
      id: user.uid,
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      country: form.country,
      isVerified: false,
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
          promo: form.acceptMarketing || false,
        },
        langue: 'fr',
        biometric: false,
      },
      stats: { totalReservations: 0, totalSubscriptions: 0 },
    };

    await firestoreService.set('users', user.uid, newUser as any);
    return user;
  },

  async login(form: LoginForm): Promise<FirebaseUser> {
    const { auth } = getFirebaseApp();
    if (!auth) throw new Error('Auth non initialisé');

    const { user } = await signInWithEmailAndPassword(auth, form.email, form.password);
    await firestoreService.update('users', user.uid, {
      lastLoginAt: Timestamp.now(),
    });
    return user;
  },

  async logout() {
    const { auth } = getFirebaseApp();
    if (auth) await signOut(auth);
  },

  async resetPassword(email: string) {
    const { auth } = getFirebaseApp();
    if (!auth) throw new Error('Auth non initialisé');
    await sendPasswordResetEmail(auth, email);
  },

  onAuthStateChanged(callback: (user: FirebaseUser | null) => void) {
    const { auth } = getFirebaseApp();
    if (!auth) return () => {};
    return onAuthStateChanged(auth, callback);
  },

  async getCurrentUser(): Promise<User | null> {
    const { auth } = getFirebaseApp();
    if (!auth || !auth.currentUser) return null;
    return firestoreService.get<User>('users', auth.currentUser.uid);
  },
};
