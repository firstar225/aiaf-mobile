import { getFirebaseApp } from './firebase';
import { FIRESTORE_COLLECTIONS } from '../constants/config';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  DocumentData,
  QueryConstraint,
  DocumentSnapshot,
} from 'firebase/firestore';

function getDb() {
  const { firestore } = getFirebaseApp();
  if (!firestore) throw new Error('Firestore non initialisé');
  return firestore;
}

export const firestoreService = {
  async get<T>(collectionName: string, id: string): Promise<T | null> {
    const snap = await getDoc(doc(getDb(), collectionName, id));
    return snap.exists() ? ({ id: snap.id, ...snap.data() } as T) : null;
  },

  async getMany<T>(
    collectionName: string,
    constraints: QueryConstraint[] = []
  ): Promise<T[]> {
    const q = query(collection(getDb(), collectionName), ...constraints);
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
  },

  async set(collectionName: string, id: string, data: DocumentData) {
    await setDoc(doc(getDb(), collectionName, id), {
      ...data,
      createdAt: data.createdAt || Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  },

  async update(collectionName: string, id: string, data: Partial<DocumentData>) {
    await updateDoc(doc(getDb(), collectionName, id), {
      ...data,
      updatedAt: Timestamp.now(),
    });
  },

  async delete(collectionName: string, id: string) {
    await deleteDoc(doc(getDb(), collectionName, id));
  },

  async getManyWithCursor<T>(
    collectionName: string,
    constraints: QueryConstraint[] = []
  ): Promise<{ items: T[]; lastDoc: DocumentSnapshot | null }> {
    const q = query(collection(getDb(), collectionName), ...constraints);
    const snap = await getDocs(q);
    const lastVisible = snap.docs[snap.docs.length - 1] || null;
    return {
      items: snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T),
      lastDoc: lastVisible,
    };
  },

  async add(collectionName: string, data: DocumentData): Promise<string> {
    const docRef = await addDoc(collection(getDb(), collectionName), {
      ...data,
      createdAt: data.createdAt || Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  },

  async getCollection<T>(collectionName: string): Promise<T[]> {
    const snap = await getDocs(collection(getDb(), collectionName));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
  },

  collections: FIRESTORE_COLLECTIONS,
};
