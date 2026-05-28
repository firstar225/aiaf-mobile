export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  icon: string;
  illustration?: string;
  description: string;
  shortDescription: string;
  price?: string;
  isQuoteRequired?: boolean;
  subServices: SubService[];
  order: number;
}

export interface SubService {
  title: string;
  description: string;
}

export type ServiceCategory =
  | 'amenagement_foncier'
  | 'promotion_immobiliere'
  | 'construction_btp'
  | 'services_fonciers'
  | 'digital_conseils'
  | 'gestion_locative';

export const SERVICE_CATEGORIES: Record<ServiceCategory, {
  label: string;
  icon: string;
  color: string;
}> = {
  amenagement_foncier: {
    label: 'Aménagement Foncier',
    icon: 'map-outline',
    color: '#1D4ED8',
  },
  promotion_immobiliere: {
    label: 'Promotion Immobilière',
    icon: 'business-outline',
    color: '#D97706',
  },
  construction_btp: {
    label: 'Construction & BTP',
    icon: 'construct-outline',
    color: '#059669',
  },
  services_fonciers: {
    label: 'Services Fonciers & Juridiques',
    icon: 'document-text-outline',
    color: '#DC2626',
  },
  digital_conseils: {
    label: 'Digital & Conseils',
    icon: 'trending-up-outline',
    color: '#2563EB',
  },
  gestion_locative: {
    label: 'Gestion Locative',
    icon: 'home-outline',
    color: '#7C3AED',
  },
};
