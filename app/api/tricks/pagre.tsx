// FILE: app/tricks/page.tsx
import { storage } from '@/lib/storage';
import type { Trick } from '@/lib/types';
import { TrickGrid } from '@/components/trick-grid';


export default async function TricksPage() {
const tricks: Trick[] = await storage.list();
return (
<div className="mx-auto max-w-5xl p-4">
<h1 className="mb-4 text-2xl font-bold">Trick Library</h1>
<TrickGrid tricks={tricks} />
</div>
);
}