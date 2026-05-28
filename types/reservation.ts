import { Timestamp, PaymentMode } from './common';

export interface Reservation {
  id: string;
  userId: string;
  offerId: string;
  status: 'en_attente' | 'confirmee' | 'visite_planifiee' | 'annulee';
  fullName: string;
  phone: string;
  email: string;
  profession: string;
  preferredVisitDate: Timestamp;
  preferredVisitTime: string;
  message?: string;
  paymentMode: PaymentMode;
  depositAmount?: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  confirmedAt?: Timestamp;
}

export interface ReservationForm {
  offerId: string;
  fullName: string;
  phone: string;
  email: string;
  profession: string;
  preferredVisitDate: Date;
  preferredVisitTime: string;
  message?: string;
  paymentMode: PaymentMode;
  depositAmount?: number;
}
