// app/page.tsx
import Link from 'next/link';


export default function Home() {
return (
<div className="space-y-6">
<section className="rounded-2xl border border-neutral-800 p-6">
<h1 className="text-3xl font-bold">SkateTrick Library</h1>
<p className="mt-2 opacity-80">Upload trick videos, share lessons, and mint tutorials on Zora. Prime Mates unlock pro walkthroughs.</p>
<div className="mt-4 flex gap-3">
<Link href="/upload" className="rounded-xl border border-neutral-700 px-4 py-2 hover:bg-neutral-800">Upload a trick</Link>
<Link href="/tricks" className="rounded-xl border border-neutral-700 px-4 py-2 hover:bg-neutral-800">Browse tricks</Link>
</div>
</section>
<section className="rounded-2xl border border-neutral-800 p-6">
<h2 className="text-xl font-semibold">How monetization works</h2>
<ol className="mt-2 list-decimal space-y-1 pl-6 opacity-90">
<li>Create a premint (Zora 1155) from your lesson.</li>
<li>Share to Farcaster; collectors mint; you earn protocol rewards.</li>
<li>Optionally gate advanced steps to Prime Mates holders.</li>
</ol>
</section>
</div>
);
}
