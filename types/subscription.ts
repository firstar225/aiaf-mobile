import { Timestamp, DocumentFile, FinancingMode } from './common';

export interface Subscription {
  id: string;
  userId: string;
  projectId: string;
  status: 'en_attente' | 'confirmee' | 'en_cours' | 'terminee' | 'annulee';
  unitsRequested: number;
  preferredUnit?: string;
  budget: number;
  financingMode: FinancingMode;
  professionalInfo?: {
    employer: string;
    salary: number;
  };
  message?: string;
  documents: string[];
  paymentSchedule: PaymentSchedule[];
  createdAt: Timestamp;
  signedAt?: Timestamp;
}

export interface PaymentSchedule {
  dueDate: Timestamp;
  amount: number;
  status: 'en_attente' | 'paye' | 'retard';
  paidAt?: Timestamp;
}
