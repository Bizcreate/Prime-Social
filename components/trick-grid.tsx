// FILE: components/trick-card.tsx (drop-in replacement)


<header className="flex items-start justify-between gap-3">
<div>
<h3 className="text-lg font-semibold">{trick.title}</h3>
<div className="mt-1 flex flex-wrap gap-2 text-xs">
{/* badges: content type / board style if available */}
{'contentType' in trick && (trick as any).contentType && (
<span className="rounded-full border border-neutral-700 px-2 py-0.5">{(trick as any).contentType}</span>
)}
{'boardStyle' in trick && (trick as any).boardStyle && (
<span className="rounded-full border border-neutral-700 px-2 py-0.5">{(trick as any).boardStyle}</span>
)}
<span className="rounded-full border border-neutral-700 px-2 py-0.5">{trick.stance}</span>
<span className="rounded-full border border-neutral-700 px-2 py-0.5">{trick.difficulty}</span>
{trick.tags.map((t) => (
<span key={t} className="rounded-full border border-neutral-700 px-2 py-0.5">#{t}</span>
))}
</div>
</div>
<button
onClick={toggle}
className={`rounded-lg border px-3 py-1 text-sm ${liked ? 'border-pink-500 text-pink-400' : 'border-neutral-700 hover:bg-neutral-800'}`}
aria-pressed={liked}
>
{liked ? '♥ Liked' : '♡ Like'}
</button>
</header>


<section className="space-y-1">
<h4 className="font-semibold">Lesson</h4>
<ol className="list-decimal pl-6">
{trick.lesson.slice(0, unlocked ? trick.lesson.length : 2).map((s) => (
<li key={s.step}>{s.text}</li>
))}
</ol>
{!unlocked && trick.lesson.length > 2 && (
<p className="text-sm opacity-70">Connect wallet with Prime Mates to unlock pro steps.</p>
)}
</section>


<footer className="flex flex-wrap gap-2">
<a className="rounded-lg border border-neutral-700 px-3 py-1 text-sm hover:bg-neutral-800" href={buildWarpcastShare('Learn this trick!', frameUrl)}>
Share on Farcaster
</a>
<a className="rounded-lg border border-neutral-700 px-3 py-1 text-sm hover:bg-neutral-800" href={buildXShare('Learn this trick!', pageUrl)}>
Share on X
</a>
<button className="rounded-lg border border-neutral-700 px-3 py-1 text-sm hover:bg-neutral-800" onClick={() => navigator.clipboard?.writeText(pageUrl)}>Copy link</button>
<button className="rounded-lg border border-neutral-700 px-3 py-1 text-sm hover:bg-neutral-800" onClick={() => navigator.clipboard?.writeText(frameUrl)}>Copy frame</button>
</footer>
</article>
);
}
