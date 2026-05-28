export type Timestamp = {
  seconds: number;
  nanoseconds: number;
};

export type Location = {
  city: string;
  commune: string;
  quartier: string;
  coordinates: {
    lat: number;
    lng: number;
  };
};

export type DocumentFile = {
  name: string;
  type: 'plan' | 'permis' | 'titre_foncier' | 'etude' | 'contrat' | 'recu' | 'autre';
  url: string;
  isPublic: boolean;
  uploadedAt: Timestamp;
};

export type Budget = {
  min: number;
  max: number;
  currency: 'FCFA';
};

export type ContactPreference = 'whatsapp' | 'appel' | 'email' | 'rdv_agence';

export type PaymentMode = 'cash' | 'virement' | 'orange_money' | 'mtn_momo' | 'wave';

export type FinancingMode = 'fonds_propres' | 'credit_bancaire' | 'paiement_echelonne';

export type RequestStatus = 'en_attente' | 'en_cours' | 'termine' | 'annule' | 'rejeté';
