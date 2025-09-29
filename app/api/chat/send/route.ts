// FILE: app/api/chat/send/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, cert, getApps } from 'firebase-admin/app';


function init(){ if(getApps().length) return; const key=(process.env.FIREBASE_PRIVATE_KEY||'').replace(/\\n/g,'\n'); initializeApp({ credential: cert({ projectId: process.env.FIREBASE_PROJECT_ID, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey: key } as any) }); }


export async function POST(req: NextRequest){
init();
const body = await req.json().catch(()=>null);
if(!body || !body.room || !body.text) return NextResponse.json({error:'room and text required'}, {status:400});
const db = getFirestore();
const msg = { text: String(body.text).slice(0, 2000), from: body.from || 'anon', createdAt: Date.now() };
const ref = await db.collection('rooms').doc(body.room).collection('messages').add(msg);
return NextResponse.json({ id: ref.id });
}

