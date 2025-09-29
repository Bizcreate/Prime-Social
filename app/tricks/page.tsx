// app/tricks/page.tsx
import { storage } from '@/lib/storage';
import type { Trick } from '@/lib/types';
import { contentTypeOptions, boardStyleOptions } from '@/lib/validate';

export default async function TricksPage() {
  const tricks: Trick[] = await storage.list();
  const types: string[] = [...contentTypeOptions];
  const boards: string[] = [...boardStyleOptions];

  return (
    <div className="mx-auto max-w-5xl space-y-4 p-4">
      {/* use types/boards in your filters */}
    </div>
  );
}

function Filters({ types, boards }: { types: string[]; boards: string[] }) {
return (
<form className="flex flex-wrap items-center gap-2" action="/tricks" method="get">
<select name="type" className="rounded-lg bg-neutral-900 p-2">
<option value="">All types</option>
{types.map(t=> <option key={t}>{t}</option>)}
</select>
<select name="board" className="rounded-lg bg-neutral-900 p-2">
<option value="">All boards</option>
{boards.map(b=> <option key={b}>{b}</option>)}
</select>
</form>
);
}


function Grid({ tricks }: { tricks: Trick[] }) {
return (
<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
{tricks.map(t => <TrickCard key={t.id} trick={t} />)}
</div>
);
}
