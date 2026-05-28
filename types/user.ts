import { Timestamp } from './common';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profilePhoto?: string;
  country: string;
  city?: string;
  createdAt: Timestamp;
  lastLoginAt: Timestamp;
  isVerified: boolean;
  pushToken?: string;
  preferences: UserPreferences;
  stats: UserStats;
}

export interface UserPreferences {
  notifications: boolean;
  categories: {
    reservation: boolean;
    project: boolean;
    newOffer: boolean;
    payment: boolean;
    documents: boolean;
    promo: boolean;
  };
  langue: 'fr' | 'en';
  biometric: boolean;
}

export interface UserStats {
  totalReservations: number;
  totalSubscriptions: number;
}

export interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  country: string;
  acceptTerms: boolean;
  acceptMarketing?: boolean;
}

export interface LoginForm {
  email: string;
  password: string;
}

export interface ForgotPasswordForm {
  email?: string;
  phone?: string;
}

export interface UpdateProfileForm {
  firstName?: string;
  lastName?: string;
  phone?: string;
  city?: string;
  profilePhoto?: string;
}
