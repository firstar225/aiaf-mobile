# AIAF Mobile 🏗️

Application mobile officielle de **l'Agence Ivoirienne d'Aménagement Foncier (AIAF)**.

Disponible sur iOS et Android.

## Fonctionnalités

- 📱 **Catalogue des offres** : Terrains, villas, appartements, locaux commerciaux
- 🏗️ **Projets en cours** : Suivi des lotissements et constructions
- 📋 **Services AIAF** : Aménagement foncier, promotion immobilière, BTP
- 🔐 **Espace utilisateur** : Dashboard, réservations, souscriptions, documents
- 💰 **Paiements Mobile Money** : Orange Money, MTN MoMo, Wave
- 🔔 **Notifications push** : Alertes en temps réel
- 🌙 **Mode sombre** : Support complet
- 📍 **Cartes interactives** : Google Maps intégré

## Stack Technique

```
Framework : React Native 0.85 + Expo SDK 56
Routage   : Expo Router (file-based)
État      : Zustand + TanStack Query 5
UI        : React Native Paper (MD3) + Design system custom
Forms     : React Hook Form + Zod
Backend   : Firebase (Auth + Firestore + Storage + FCM)
Maps      : React Native Maps (Google Maps)
CI/CD     : Expo EAS Build
```

## Prérequis

- Node.js 22.13+
- npm ou yarn
- Expo CLI (`npx expo`)
- Compte Firebase (pour le backend)
- Compte Expo EAS (pour le déploiement)

## Installation

```bash
# Cloner le projet
git clone https://github.com/aiaf/mobile.git
cd mobile

# Installer les dépendances
npm install

# Copier et configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos clés Firebase

# Lancer en développement
npx expo start
```

## Variables d'Environnement

Voir `.env.example` pour la liste complète des variables requises :

```
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_API_URL=
EXPO_PUBLIC_WHATSAPP=
EXPO_PUBLIC_PHONE=
EXPO_PUBLIC_FCM_VAPID_KEY=
EXPO_PUBLIC_EAS_PROJECT_ID=
```

## Commandes

```bash
# Développement
npm start              # Démarrer Expo
npm run ios            # Lancer sur iOS
npm run android        # Lancer sur Android
npm run web            # Lancer sur le web

# Déploiement (Expo EAS)
npx eas build --platform ios --profile production
npx eas build --platform android --profile production
npx eas submit --platform ios
npx eas submit --platform android

# Tests
npm test               # Lancer les tests Jest
```

## Structure du Projet

```
aiaf-mobile/
├── app/                    # Pages et layouts (Expo Router)
├── components/             # Composants réutilisables
│   ├── ui/                 # Design system
│   ├── cards/              # Cartes métier
│   ├── forms/              # Composants formulaire
│   └── layout/             # Layouts
├── constants/              # Thème et configuration
├── hooks/                  # Custom hooks
├── services/               # Firebase et API
├── store/                  # Zustand stores
├── types/                  # Types TypeScript
├── utils/                  # Utilitaires
├── scripts/                # Scripts de seed
└── docs/                   # Documentation
```

## Déploiement

### iOS (App Store)
```bash
npx eas build --platform ios --profile production
npx eas submit --platform ios
```

### Android (Google Play)
```bash
npx eas build --platform android --profile production
npx eas submit --platform android
```

## Licence

Propriété de l'Agence Ivoirienne d'Aménagement Foncier (AIAF).
Tous droits réservés.
