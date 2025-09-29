// app/frames/trick/[id]/route.tsx
import { storage } from '@/lib/storage';
import { NextRequest } from 'next/server';


export async function GET(_req: NextRequest, ctx: { params: { id: string } }) {
const tricks = await storage.list();
const t = tricks.find(x => x.id === ctx.params.id);
if (!t) return new Response('Not found', { status: 404 });


const pageUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/tricks#${t.id}`;
const image = t.coverImage || `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/og.png`;


const html = `<!doctype html>
<html>
<head>
<meta property="og:title" content="${t.title} – SkateTrick" />
<meta property="og:image" content="${image}" />
<meta name="fc:frame" content="vNext" />
<meta name="fc:frame:image" content="${image}" />
<meta name="fc:frame:button:1" content="View Lesson" />
<meta name="fc:frame:button:1:action" content="link" />
<meta name="fc:frame:button:1:target" content="${pageUrl}" />
</head>
<body/>
</html>`;
return new Response(html, { headers: { 'Content-Type': 'text/html' } });
}
