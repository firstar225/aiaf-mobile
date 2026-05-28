import { Timestamp, Budget, DocumentFile } from './common';

export interface Project {
  id: string;
  title: string;
  category: 'lotissement' | 'construction' | 'renovation' | 'btp' | 'digital';
  status: 'en_cours' | 'a_venir' | 'termine' | 'ouvert_souscription';
  description: string;
  location: string;
  totalArea?: number;
  totalUnits?: number;
  availableUnits?: number;
  startDate: Timestamp;
  deliveryDate: Timestamp;
  progressPercent: number;
  minInvestment: number;
  images: string[];
  gallery: string[];
  documents: DocumentFile[];
  features: string[];
  updates: ProjectUpdate[];
  subscribers?: number;
}

export interface ProjectUpdate {
  date: Timestamp;
  title: string;
  description: string;
  photos: string[];
}

export interface SubscriptionForm {
  projectId: string;
  userId: string;
  unitsRequested: number;
  preferredUnit?: string;
  budget: number;
  financingMode: 'fonds_propres' | 'credit_bancaire' | 'paiement_echelonne';
  professionalInfo?: {
    employer: string;
    salary: number;
  };
  message?: string;
  acceptedTerms: boolean;
}

export interface CustomProjectRequest {
  id: string;
  userId: string;
  requestType: 'construction' | 'renovation' | 'amenagement' | 'conseil' | 'autre';
  title: string;
  description: string;
  location: string;
  budget: Budget;
  timeline: string;
  documents?: string[];
  contactPreference: 'whatsapp' | 'appel' | 'email' | 'rdv_agence';
  availabilities: string[];
  status: 'en_attente' | 'en_cours' | 'termine' | 'annule';
  createdAt: Timestamp;
  assignedTo?: string;
}

export interface CustomRequestForm {
  requestType: CustomProjectRequest['requestType'];
  title: string;
  description: string;
  location: string;
  budgetMin: number;
  budgetMax: number;
  timeline: string;
  contactPreference: CustomProjectRequest['contactPreference'];
  availabilities: string[];
}
