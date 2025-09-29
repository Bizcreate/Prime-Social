// FILE: lib/share.ts (replace with referral-aware helpers)
import { defaultReferrer } from './primeMatesConfig';


export function originBase() {
if (typeof window !== 'undefined') return window.location.origin;
return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
}
export function buildFrameUrl(id: string) { return `${originBase()}/frames/trick/${id}`; }
export function buildTrickUrl(id: string) { return `${originBase()}/tricks#${id}`; }


export function buildWarpcastShare(text: string, embedUrl: string) {
const u = new URL('https://warpcast.com/~/compose');
u.searchParams.set('text', text);
u.searchParams.append('embeds[]', embedUrl);
return u.toString();
}
export function buildXShare(text: string, url: string) {
const u = new URL('https://twitter.com/intent/tweet');
u.searchParams.set('text', `${text} ${url}`);
return u.toString();
}
// FILE: lib/share.ts
export function originBase(){ if (typeof window !== 'undefined') return window.location.origin; return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'; }
export function buildFrameUrl(id: string){ return `${originBase()}/frames/trick/${id}`; }
export function buildTrickUrl(id: string){ return `${originBase()}/tricks#${id}`; }
export function buildWarpcastShare(text: string, embedUrl: string){ const u = new URL('https://warpcast.com/~/compose'); u.searchParams.set('text', text); u.searchParams.append('embeds[]', embedUrl); return u.toString(); }
export function buildXShare(text: string, url: string){ const u = new URL('https://twitter.com/intent/tweet'); u.searchParams.set('text', `${text} ${url}`); return u.toString(); }

export function buildZoraCollectLink(chainId: number, contractOrPremintId: string, referrer?: `0x${string}`) {
const u = new URL(`https://zora.co/collect/${chainId}/${contractOrPremintId}`);
const r = referrer || defaultReferrer();
if (r) u.searchParams.set('referrer', r);
return u.toString();
}
