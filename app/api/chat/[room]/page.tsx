// FILE: app/chat/[room]/page.tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { useAccount } from 'wagmi';


export default function ChatRoom({ params }: { params: { room: string } }) {
const room = decodeURIComponent(params.room || 'collectors');
const { address } = useAccount();
const [messages, setMessages] = useState<{id:string,text:string,from:string,createdAt:number}[]>([]);
const [text, setText] = useState('');
const endRef = useRef<HTMLDivElement>(null);


useEffect(() => {
const es = new EventSource(`/api/chat/subscribe?room=${encodeURIComponent(room)}`);
es.onmessage = (e) => {
const msg = JSON.parse(e.data);
setMessages((prev) => (prev.find((m) => m.id === msg.id) ? prev : [...prev, msg]));
endRef.current?.scrollIntoView({ behavior: 'smooth' });
};
return () => es.close();
}, [room]);


async function send() {
if (!text.trim()) return;
await fetch('/api/chat/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ room, text, from: address || 'anon' }) });
setText('');
}


return (
<div className="mx-auto flex h-[80vh] max-w-3xl flex-col rounded-xl border border-neutral-800 p-4">
<header className="mb-2 flex items-center justify-between">
<h1 className="text-xl font-semibold">#{room} chat</h1>
<a className="text-sm opacity-70 hover:underline" href="/chat/collectors">Collectors</a>
</header>
<div className="flex-1 space-y-2 overflow-y-auto">
{messages.map((m) => (
<div key={m.id} className="rounded-lg border border-neutral-800 p-2">
<div className="text-xs opacity-70">{m.from}</div>
<div>{m.text}</div>
</div>
))}
<div ref={endRef} />
</div>
<div className="mt-3 flex gap-2">
<input className="flex-1 rounded-lg bg-neutral-900 p-2" placeholder="Say gm…" value={text} onChange={(e)=>setText(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter') send(); }} />
<button className="rounded-lg border border-neutral-700 px-3 py-2 hover:bg-neutral-800" onClick={send}>Send</button>
</div>
</div>
);
}