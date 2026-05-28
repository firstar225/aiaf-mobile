import { Location, Timestamp, DocumentFile } from './common';

export interface Offer {
  id: string;
  title: string;
  type: 'terrain' | 'villa' | 'appartement' | 'commercial' | 'agricole';
  status: 'disponible' | 'reserve' | 'vendu';
  price: number;
  surface: number;
  location: Location;
  images: string[];
  description: string;
  features: string[];
  documents: DocumentFile[];
  isNew: boolean;
  isFeatured: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface OfferFilters {
  type?: Offer['type'];
  location?: {
    commune?: string;
    quartier?: string;
  };
  priceMin?: number;
  priceMax?: number;
  surfaceMin?: number;
  surfaceMax?: number;
  status?: Offer['status'];
}

export type OfferSort = 'price_asc' | 'price_desc' | 'newest' | 'surface';
