import { NavigatorScreenParams } from 'expo-router/react-navigation';

export type AuthStackParamList = {
  'login': undefined;
  'register': undefined;
  'forgot-password': undefined;
  'verify-otp': { phone: string; email?: string };
};

export type MainTabParamList = {
  'index': undefined;
  'services': undefined;
  'offres': undefined;
  'projets': undefined;
  'profil': undefined;
};

export type OfferStackParamList = {
  'offres/[id]': { id: string };
  'offres/reserver': { offerId: string };
};

export type ProjectStackParamList = {
  'projets/[id]': { id: string };
  'projets/souscrire': { projectId: string };
  'projets/demande-personnalisee': undefined;
};

export type AccountStackParamList = {
  'compte/dashboard': undefined;
  'compte/mes-reservations': undefined;
  'compte/mes-projets': undefined;
  'compte/documents': undefined;
  'compte/parametres': undefined;
};

export type RootStackParamList = {
  '(auth)': NavigatorScreenParams<AuthStackParamList>;
  '(tabs)': NavigatorScreenParams<MainTabParamList>;
  'offres/[id]': { id: string };
  'offres/reserver': { offerId: string };
  'projets/[id]': { id: string };
  'projets/souscrire': { projectId: string };
  'projets/demande-personnalisee': undefined;
  'compte/dashboard': undefined;
  'compte/mes-reservations': undefined;
  'compte/mes-projets': undefined;
  'compte/documents': undefined;
  'compte/parametres': undefined;
};
