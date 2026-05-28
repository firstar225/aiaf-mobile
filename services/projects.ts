import { firestoreService } from './firestore';
import { Project, Service } from '../types';
import { where, orderBy, QueryConstraint } from 'firebase/firestore';

export const projectService = {
  async getAll(status?: string): Promise<Project[]> {
    const constraints: QueryConstraint[] = [orderBy('startDate', 'desc')];
    if (status && status !== 'tous') {
      constraints.push(where('status', '==', status));
    }
    return firestoreService.getMany<Project>('projects', constraints);
  },

  async getById(id: string): Promise<Project | null> {
    return firestoreService.get<Project>('projects', id);
  },

  async getSubscribable(): Promise<Project[]> {
    return firestoreService.getMany<Project>('projects', [
      where('status', '==', 'ouvert_souscription'),
      orderBy('startDate', 'desc'),
    ]);
  },
};

export const serviceService = {
  async getAll(): Promise<Service[]> {
    return firestoreService.getMany<Service>('services', [
      orderBy('order', 'asc'),
    ]);
  },

  async getById(id: string): Promise<Service | null> {
    return firestoreService.get<Service>('services', id);
  },
};
