import { create } from 'zustand';
import { Offer } from '../types';

interface OfferState {
  offers: Offer[];
  featured: Offer[];
  newOffers: Offer[];
  selectedOffer: Offer | null;
  isLoading: boolean;
  error: string | null;
  setOffers: (offers: Offer[]) => void;
  setFeatured: (offers: Offer[]) => void;
  setNewOffers: (offers: Offer[]) => void;
  setSelected: (offer: Offer | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useOfferStore = create<OfferState>((set) => ({
  offers: [],
  featured: [],
  newOffers: [],
  selectedOffer: null,
  isLoading: false,
  error: null,

  setOffers: (offers) => set({ offers }),
  setFeatured: (offers) => set({ featured: offers }),
  setNewOffers: (offers) => set({ newOffers: offers }),
  setSelected: (offer) => set({ selectedOffer: offer }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
