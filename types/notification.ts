import { Timestamp } from './common';

export interface AppNotification {
  id: string;
  userId: string;
  category: 'RESERVATION' | 'PROJECT_UPDATE' | 'NEW_OFFER' | 'PAYMENT' | 'DOCUMENTS' | 'PROMO';
  title: string;
  body: string;
  data?: Record<string, string>;
  isRead: boolean;
  createdAt: Timestamp;
}
