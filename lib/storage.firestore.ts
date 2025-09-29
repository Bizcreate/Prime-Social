import type { StorageAdapter } from './storage';
import type { Trick } from './types';

export async function createFirestoreAdapter(): Promise<StorageAdapter> {
  const { getApps, initializeApp, cert } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');

  if (!getApps().length) {
    const projectId = process.env.FIREBASE_PROJECT_ID || process.env.GCLOUD_PROJECT;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    let privateKey = process.env.FIREBASE_PRIVATE_KEY;

    if (!projectId || !clientEmail || !privateKey) {
      throw new Error('Missing Firebase Admin credentials (FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY)');
    }
    // handle escaped newlines in env
    if (!privateKey.startsWith('-----BEGIN')) {
      privateKey = privateKey.replace(/\\n/g, '\n');
    }

    initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
    });
  }

  const db = getFirestore();
  const collectionName = process.env.FIRESTORE_COLLECTION || 'tricks';
  const col = db.collection(collectionName);

  const adapter: StorageAdapter = {
    async list() {
      const snap = await col.orderBy('createdAt', 'desc').limit(200).get();
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Trick, 'id'>) } as Trick));
    },
    async create(t: Trick) {
      await col.doc(t.id).set(t);
      return t;
    },
  };

  return adapter;
}