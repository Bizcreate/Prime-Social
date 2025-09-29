// app/api/tricks/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';
import { trickSchema } from '@/lib/validate';
import { Trick } from '@/lib/types';
import { randomUUID } from 'node:crypto';


export async function GET() {
const tricks = await storage.list();
return NextResponse.json(tricks);
}


export async function POST(req: NextRequest) {
try {
const body = await req.json();
const parsed = trickSchema.parse(body);
const trick: Trick = {
id: randomUUID(),
createdAt: new Date().toISOString(),
...parsed,
monetization: undefined,
};
await storage.create(trick);
return NextResponse.json({ id: trick.id });
} catch (e: any) {
return NextResponse.json({ error: e?.message || 'Invalid' }, { status: 400 });
}
}
