import { reservationService, subscriptionService, customRequestService } from '../services/reservations';

jest.mock('../services/firestore', () => ({
  firestoreService: {
    add: jest.fn(() => Promise.resolve('mock-id-123')),
    getMany: jest.fn(() => Promise.resolve([])),
    update: jest.fn(),
    set: jest.fn(),
    get: jest.fn(),
    delete: jest.fn(),
    getCollection: jest.fn(),
    collections: {},
  },
}));

describe('reservationService', () => {
  it('creates a reservation and returns an id', async () => {
    const id = await reservationService.create(
      {
        offerId: 'offer-1',
        fullName: 'Jean Kouassi',
        phone: '+225 01 02 03 04 05',
        email: 'jean@email.com',
        profession: 'Ingénieur',
        preferredVisitDate: new Date('2025-06-15'),
        preferredVisitTime: '10:00',
        paymentMode: 'orange_money',
      },
      'user-1'
    );
    expect(id).toBe('mock-id-123');
  });

  it('gets reservations by user', async () => {
    const result = await reservationService.getByUser('user-1');
    expect(Array.isArray(result)).toBe(true);
  });

  it('cancels a reservation', async () => {
    await reservationService.cancel('res-1');
    const { firestoreService } = require('../services/firestore');
    expect(firestoreService.update).toHaveBeenCalledWith('reservations', 'res-1', { status: 'annulee' });
  });
});

describe('subscriptionService', () => {
  it('creates a subscription', async () => {
    const id = await subscriptionService.create(
      {
        projectId: 'proj-1',
        fullName: 'Jean Kouassi',
        phone: '+225 01 02 03 04 05',
        email: 'jean@email.com',
        numberOfShares: 5,
      },
      'user-1'
    );
    expect(id).toBe('mock-id-123');
  });
});

describe('customRequestService', () => {
  it('creates a custom request', async () => {
    const id = await customRequestService.create(
      {
        fullName: 'Jean Kouassi',
        phone: '+225 01 02 03 04 05',
        email: 'jean@email.com',
        propertyType: 'terrain',
        surfaceMin: 200,
        surfaceMax: 500,
        budgetMin: 10000000,
        budgetMax: 50000000,
        location: 'Cocody',
        description: 'Terrain résidentiel',
      },
      'user-1'
    );
    expect(id).toBe('mock-id-123');
  });
});
