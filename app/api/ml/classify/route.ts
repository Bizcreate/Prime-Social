// FILE: app/api/ml/classify/route.ts (safe proxy; returns 400 if not configured)
import { NextRequest, NextResponse } from 'next/server';


export async function POST(req: NextRequest) {
try {
const url = process.env.ML_INFERENCE_URL;
if (!url) return NextResponse.json({ error: 'ML_INFERENCE_URL not set' }, { status: 400 });


const { videoUrl } = await req.json();
if (!videoUrl) return NextResponse.json({ error: 'Missing videoUrl' }, { status: 400 });


const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ videoUrl }) });
if (!res.ok) return NextResponse.json({ error: 'ML server error', details: await res.text() }, { status: 502 });
const data = await res.json();
return NextResponse.json(data);
} catch (e: any) { return NextResponse.json({ error: e?.message || 'Unexpected' }, { status: 500 }); }
}
