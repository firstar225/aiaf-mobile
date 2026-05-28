import { useState, useEffect } from 'react';
import { offerService } from '../services/offers';
import { Offer, OfferFilters } from '../types';
import { useOfferStore } from '../store/offerStore';

export function useOffers() {
  const { offers, featured, setOffers, setFeatured, setLoading, setError, isLoading, error } = useOfferStore();
  const [filters, setFilters] = useState<OfferFilters>({});

  useEffect(() => {
    loadFeatured();
  }, []);

  useEffect(() => {
    loadOffers();
  }, [filters]);

  async function loadFeatured() {
    try {
      const data = await offerService.getFeatured();
      setFeatured(data);
    } catch (err) {
      console.error('[useOffers] Error loading featured:', err);
    }
  }

  async function loadOffers() {
    try {
      setLoading(true);
      const data = await offerService.getAll(filters);
      setOffers(data);
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des offres');
    } finally {
      setLoading(false);
    }
  }

  return { offers, featured, isLoading, error, filters, setFilters, refresh: loadOffers };
}

export function useOfferDetail(id: string) {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await offerService.getById(id);
        setOffer(data);
      } catch (err) {
        console.error('[useOfferDetail] Error:', err);
      } finally {
        setLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  return { offer, loading };
}
