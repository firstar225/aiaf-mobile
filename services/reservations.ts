import { firestoreService } from './firestore';
import { Reservation, ReservationForm, Subscription, SubscriptionForm, CustomRequestForm } from '../types';
import { Timestamp } from 'firebase/firestore';
import { where, orderBy } from 'firebase/firestore';

export const reservationService = {
  async create(form: ReservationForm, userId: string): Promise<string> {
    const id = await firestoreService.add('reservations', {
      ...form,
      userId,
      status: 'en_attente',
      preferredVisitDate: Timestamp.fromDate(form.preferredVisitDate),
    });
    return id;
  },

  async getByUser(userId: string): Promise<Reservation[]> {
    return firestoreService.getMany<Reservation>('reservations', [
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
    ]);
  },

  async cancel(id: string) {
    await firestoreService.update('reservations', id, { status: 'annulee' });
  },
};

export const subscriptionService = {
  async create(form: SubscriptionForm, userId: string): Promise<string> {
    const id = await firestoreService.add('subscriptions', {
      ...form,
      userId,
      status: 'en_attente',
      paymentSchedule: [],
    });
    return id;
  },

  async getByUser(userId: string): Promise<Subscription[]> {
    return firestoreService.getMany<Subscription>('subscriptions', [
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
    ]);
  },
};

export const customRequestService = {
  async create(form: CustomRequestForm, userId: string): Promise<string> {
    const id = await firestoreService.add('customRequests', {
      ...form,
      userId,
      status: 'en_attente',
      budget: { min: form.budgetMin, max: form.budgetMax, currency: 'FCFA' },
    });
    return id;
  },

  async getByUser(userId: string): Promise<CustomRequestForm[]> {
    return firestoreService.getMany<CustomRequestForm>('customRequests', [
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
    ]);
  },
};
