import fs from 'node:fs';
import path from 'node:path';
import type { Trick } from './types';


export interface StorageAdapter {
list(): Promise<Trick[]>;
create(t: Trick): Promise<Trick>;
}


const DATA_PATH = path.join(process.cwd(), 'data');
const FILE = path.join(DATA_PATH, 'tricks.json');


class FileAdapter implements StorageAdapter {
private ensure() {
if (!fs.existsSync(DATA_PATH)) fs.mkdirSync(DATA_PATH, { recursive: true });
if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, '[]', 'utf-8');
}
async list(): Promise<Trick[]> {
this.ensure();
const raw = fs.readFileSync(FILE, 'utf-8');
return JSON.parse(raw) as Trick[];
}
async create(t: Trick): Promise<Trick> {
this.ensure();
const list = await this.list();
list.unshift(t);
fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
return t;
}
}


class MemoryAdapter implements StorageAdapter {
private store: Trick[] = [];
async list(): Promise<Trick[]> { return this.store; }
async create(t: Trick): Promise<Trick> { this.store.unshift(t); return t; }
}


// Synchronous default so existing imports keep working
export const storage: StorageAdapter = process.env.VERCEL ? new MemoryAdapter() : new FileAdapter();
export function storageKind() { return process.env.VERCEL ? 'memory' : 'file'; }


// Optional Firestore — call this in server routes if you want to use Firestore.
export async function getStorage(): Promise<StorageAdapter> {
const enabled = process.env.FIRESTORE_ENABLED === 'true';
const isEdge = process.env.NEXT_RUNTIME === 'edge';
if (!enabled || isEdge) return storage;


try {
// Dynamically import to avoid build-time hard dep
const { createFirestoreAdapter } = await import('./storage.firestore');
return createFirestoreAdapter();
} catch (e) {
// Module or env missing → fall back silently
return storage;
}
}

