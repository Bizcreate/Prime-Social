// components/trick-card.tsx (REPLACE)
'use client';
import type { Trick } from '@/lib/types';
import { useMemo } from 'react';
import { isYouTube, youtubeEmbedSrc } from '@/lib/media';


export function TrickCard({ trick }: { trick: Trick }){
const media = useMemo(()=>{
if (isYouTube(trick.videoUrl)) return (
<iframe className="h-full w-full" src={youtubeEmbedSrc(trick.videoUrl)} title={trick.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
);
return (<video className="h-full w-full" controls poster={trick.coverImage} preload="metadata"><source src={trick.videoUrl}/></video>);
},[trick.videoUrl, trick.coverImage, trick.title]);


return (
<article id={trick.id} className="rounded-xl border border-neutral-800 p-4 space-y-3">
<div className="aspect-video w-full overflow-hidden rounded-lg bg-black/30">{media}</div>
<header>
<h3 className="text-lg font-semibold">{trick.title}</h3>
<div className="mt-1 flex flex-wrap gap-2 text-xs">
<span className="rounded-full border border-neutral-700 px-2 py-0.5">{trick.stance}</span>
<span className="rounded-full border border-neutral-700 px-2 py-0.5">{trick.difficulty}</span>
{trick.tags.map(t => <span key={t} className="rounded-full border border-neutral-700 px-2 py-0.5">#{t}</span>)}
</div>
</header>
<section className="space-y-1">
<h4 className="font-semibold">Lesson</h4>
<ol className="list-decimal pl-6">{trick.lesson.map(s => <li key={s.step}>{s.text}</li>)}</ol>
</section>
</article>
);
}
