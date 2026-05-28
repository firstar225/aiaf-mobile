import { useEffect } from 'react';
import { router } from 'expo-router';
import * as Linking from 'expo-linking';

const prefixes = ['aiaf://', 'https://aiaf.ci', 'https://*.aiaf.ci'];

export function useDeepLinks() {
  useEffect(() => {
    const handleDeepLink = (event: { url: string }) => {
      const url = event?.url;
      if (!url) return;

      const parsed = Linking.parse(url);
      const path = parsed.path || parsed.hostname;

      if (!path || path === '') return;

      if (path.startsWith('offres/')) {
        const id = path.split('/')[1];
        router.push(`/offres/${id}`);
      } else if (path.startsWith('projets/')) {
        const id = path.split('/')[1];
        router.push(`/projets/${id}`);
      } else if (path === 'reservations') {
        router.push('/compte/mes-reservations');
      } else if (path === 'notifications') {
        router.push('/notifications');
      } else if (path === 'dashboard') {
        router.push('/compte/dashboard');
      }
    };

    const subscription = Linking.addEventListener('url', handleDeepLink);

    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink(url as any);
    });

    return () => subscription.remove();
  }, []);
}

export const deepLinkConfig = {
  prefixes,
  config: {
    screens: {
      '(tabs)': {
        screens: {
          index: '',
          services: 'services',
          offres: 'offres',
          projets: 'projets',
          profil: 'profil',
        },
      },
      'offres/[id]': 'offres/:id',
      'offres/reserver': 'offres/reserver',
      'projets/[id]': 'projets/:id',
      'projets/souscrire': 'projets/souscrire',
      'notifications': 'notifications',
      'compte/dashboard': 'dashboard',
      'compte/mes-reservations': 'reservations',
      'compte/mes-projets': 'mes-projets',
      'compte/documents': 'documents',
      'compte/parametres': 'parametres',
    },
  },
};
