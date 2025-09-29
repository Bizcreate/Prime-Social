// app/api/collections/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { collectionSchema } from '@/lib/validate';
import { createCollection, listCollections } from '@/lib/collections';
import { randomUUID } from 'node:crypto';

export async function GET() {
  try {
    const items = await listCollections();
    return NextResponse.json(items);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Failed to list' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = collectionSchema.parse(body);
    const c = await createCollection({
      id: randomUUID(),
      title: parsed.title,
      description: parsed.description,
      coverImage: parsed.coverImage,
      owner: undefined,
      createdAt: new Date().toISOString(),
    } as any);
    return NextResponse.json({ id: c.id });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Invalid' }, { status: 400 });
  }
}
