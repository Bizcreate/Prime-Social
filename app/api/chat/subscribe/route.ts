// FILE: app/api/chat/subscribe/route.ts
import { NextRequest } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, cert, getApps } from 'firebase-admin/app';


function init(){ if(getApps().length) return; const key=(process.env.FIREBASE_PRIVATE_KEY||'').replace(/\\n/g,'\n'); initializeApp({ credential: cert({ projectId: process.env.FIREBASE_PROJECT_ID, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey: key } as any) }); }


export async function GET(req: NextRequest){
init();
const { searchParams } = new URL(req.url);
const room = searchParams.get('room') || 'collectors';
const db = getFirestore();
const stream = new ReadableStream({
start(controller){
const enc = new TextEncoder();
controller.enqueue(enc.encode(`event: open\ndata: ok\n\n`));
const unsubscribe = db.collection('rooms').doc(room).collection('messages').orderBy('createdAt','asc').onSnapshot((snap) => {
for(const doc of snap.docChanges()){
if (doc.type==='added') {
const msg = JSON.stringify({ id: doc.doc.id, ...doc.doc.data() });
controller.enqueue(enc.encode(`data: ${msg}\n\n`));
}
}
});
// @ts-ignore
controller._unsubscribe = unsubscribe;
},
cancel(){ /* @ts-ignore */ this._unsubscribe?.(); }
});
return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' } });
}