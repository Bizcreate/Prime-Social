// lib/collections.ts
import { randomUUID } from 'node:crypto';
import type { Collection } from './types';

const store: Collection[] = [];

export async function createCollection(input: Omit<Collection, 'id' | 'createdAt'>): Promise<Collection> {
  const c: Collection = { id: randomUUID(), createdAt: new Date().toISOString(), ...input };
  store.unshift(c);
  return c;
}

export async function listCollections(): Promise<Collection[]> {
  return store;
}

export async function getCollection(id: string): Promise<Collection | undefined> {
  return store.find((c) => c.id === id);
}

export async function getCollectionsByOwner(owner?: string): Promise<Collection[]> {
  if (!owner) return store;
  return store.filter((c) => c.owner?.toLowerCase() === owner.toLowerCase());
}
