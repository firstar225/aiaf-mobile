# Architecture de l'application AIAF Mobile

## Stack Technique

| Technologie | Version | Usage |
|-------------|---------|-------|
| React Native | 0.85.3 | Framework mobile cross-platform |
| Expo SDK | 56.0.0 | Plateforme de développement et services |
| Expo Router | SDK 56 | Routage file-based (app/) |
| React Navigation | 7.x | Navigation (Stack + Tabs) |
| Zustand | 5.x | State management léger |
| TanStack Query | 5.x | Gestion des requêtes API/cache |
| React Hook Form | 7.x | Gestion des formulaires |
| Zod | 4.x | Validation des schémas |
| Firebase | Latest | Auth, Firestore, Storage, FCM, Analytics |
| React Native Paper | 5.x | UI Components Material Design 3 |

## Structure du Projet

```
aiaf-mobile/
├── app/                    # Expo Router – Pages et layouts
│   ├── (auth)/             # Écrans d'authentification
│   ├── (tabs)/             # Onglets principaux
│   ├── offres/             # Détail offre + réservation
│   ├── projets/            # Détail projet + souscription
│   └── compte/             # Espace utilisateur
├── components/
│   ├── ui/                 # Design system (AIAFButton, AIAFInput, AIAFCard, etc.)
│   ├── cards/              # Cartes métier (OfferCard, ProjectCard, ServiceCard)
│   ├── forms/              # Composants formulaire (Stepper, FormStep)
│   └── layout/             # Layout (ScreenWrapper, Header)
├── constants/              # Thème, couleurs, configuration
├── hooks/                  # Custom hooks React
├── services/               # Firebase, API services
├── store/                  # Zustand stores
├── types/                  # Interfaces TypeScript
├── utils/                  # Formateurs, validateurs
└── scripts/                # Scripts de seed données
```

## Flux de Navigation

```
Root Layout (_layout.tsx)
├── (auth)/                  # Non connecté
│   ├── login.tsx
│   ├── register.tsx
│   ├── forgot-password.tsx
│   └── verify-otp.tsx
└── (tabs)/                  # Connecté
    ├── index.tsx (Accueil)
    ├── services.tsx
    ├── offres.tsx
    ├── projets.tsx
    └── profil.tsx
        ├── offres/[id].tsx
        ├── offres/reserver.tsx
        ├── projets/[id].tsx
        ├── projets/souscrire.tsx
        ├── projets/demande-personnalisee.tsx
        └── compte/
            ├── dashboard.tsx
            ├── mes-reservations.tsx
            ├── mes-projets.tsx
            ├── documents.tsx
            └── parametres.tsx
```

## Design System

Basé sur les constantes définies dans `constants/theme.ts` :

- **Couleurs primaires** : Bleu institutionnel (#1D4ED8)
- **Couleurs secondaires** : Or/ocre foncier (#D97706)
- **Typographie** : Inter (corps) + Poppins (titres)
- **Espacement** : Système à 4 points (4, 8, 12, 16, 20, 24, 32, 48)
- **Ombres** : 3 niveaux (sm, md, lg)

## Gestion d'État

- **Zustand** : État global (auth, UI, stores métier)
- **TanStack Query** : Cache côté serveur et synchronisation Firestore
- **React Hook Form + Zod** : État local des formulaires avec validation

## Firebase Collections

- `users` : Profils utilisateurs
- `offers` : Catalogue des offres
- `projects` : Projets AIAF
- `reservations` : Réservations utilisateurs
- `subscriptions` : Souscriptions projets
- `customRequests` : Demandes personnalisées
- `services` : Catalogue services
- `news` : Actualités AIAF
- `notifications` : Centre de notifications
- `documents` : Documents partagés

## Sécurité

- Firestore Security Rules : chaque utilisateur ne lit que ses propres données
- API Keys stockées dans .env (expo-constants)
- Chiffrement local via expo-secure-store
- Validation inputs côté client (Zod) et côté serveur (Firestore Rules)

## Performance

- Lazy loading des images (expo-image)
- Pagination Firestore (curseurs)
- Memoization (React.memo, useMemo, useCallback)
- Skeleton screens
- Hermes engine (Android)
- Bundle splitting (Expo)
