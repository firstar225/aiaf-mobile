import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { reservationService, subscriptionService } from '../services/reservations';
import { notificationService } from '../services/notifications';
import { offerService } from '../services/offers';
import { AppNotification } from '../types';
import { Offer } from '../types';

interface DashboardData {
  reservationCount: number;
  subscriptionCount: number;
  pendingRequestsCount: number;
  recentNotifications: AppNotification[];
  recommendedOffer: Offer | null;
  isLoading: boolean;
  error: string | null;
}

export function useDashboard(): DashboardData {
  const { user } = useAuth();
  const [reservationCount, setReservationCount] = useState(0);
  const [subscriptionCount, setSubscriptionCount] = useState(0);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);
  const [recentNotifications, setRecentNotifications] = useState<AppNotification[]>([]);
  const [recommendedOffer, setRecommendedOffer] = useState<Offer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }
    const userId = user.id;

    let cancelled = false;

    async function loadDashboard() {
      try {
        setIsLoading(true);
        setError(null);

        const [reservations, subscriptions, notifications, featured] = await Promise.all([
          reservationService.getByUser(userId),
          subscriptionService.getByUser(userId),
          notificationService.getRecentByUser(userId, 5),
          offerService.getFeatured(),
        ]);

        if (cancelled) return;

        setReservationCount(reservations.length);
        setSubscriptionCount(subscriptions.length);
        setPendingRequestsCount(reservations.filter((r) => r.status === 'en_attente').length);
        setRecentNotifications(notifications);
        setRecommendedOffer(featured[0] || null);
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || 'Erreur lors du chargement du tableau de bord');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  return {
    reservationCount,
    subscriptionCount,
    pendingRequestsCount,
    recentNotifications,
    recommendedOffer,
    isLoading,
    error,
  };
}
