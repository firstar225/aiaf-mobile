import { firestoreService } from './firestore';
import { Offer, OfferFilters } from '../types';
import { where, orderBy, limit, QueryConstraint } from 'firebase/firestore';

export const offerService = {
  async getAll(filters?: OfferFilters, sortBy?: string, pageSize = 20): Promise<Offer[]> {
    const constraints: QueryConstraint[] = [limit(pageSize)];

    if (filters?.type) {
      constraints.push(where('type', '==', filters.type));
    }
    if (filters?.status) {
      constraints.push(where('status', '==', filters.status));
    } else {
      constraints.push(where('status', '==', 'disponible'));
    }
    if (filters?.priceMin !== undefined) {
      constraints.push(where('price', '>=', filters.priceMin));
    }
    if (filters?.priceMax !== undefined) {
      constraints.push(where('price', '<=', filters.priceMax));
    }

    switch (sortBy) {
      case 'price_asc':
        constraints.push(orderBy('price', 'asc'));
        break;
      case 'price_desc':
        constraints.push(orderBy('price', 'desc'));
        break;
      case 'surface':
        constraints.push(orderBy('surface', 'asc'));
        break;
      default:
        constraints.push(orderBy('createdAt', 'desc'));
    }

    return firestoreService.getMany<Offer>('offers', constraints);
  },

  async getById(id: string): Promise<Offer | null> {
    return firestoreService.get<Offer>('offers', id);
  },

  async getFeatured(): Promise<Offer[]> {
    return firestoreService.getMany<Offer>('offers', [
      where('isFeatured', '==', true),
      where('status', '==', 'disponible'),
      limit(3),
    ]);
  },

  async getNew(): Promise<Offer[]> {
    return firestoreService.getMany<Offer>('offers', [
      where('isNew', '==', true),
      where('status', '==', 'disponible'),
      limit(6),
    ]);
  },
};
