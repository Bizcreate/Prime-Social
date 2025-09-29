// app/collections/page.tsx
import { listCollections } from '@/lib/collections';

export default async function CollectionsPage() {
  const cols = await listCollections();
  return (
    <div className="mx-auto max-w-5xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Collections</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cols.map((c) => (
          <a
            key={c.id}
            className="rounded-xl border border-neutral-800 p-4 hover:bg-neutral-900"
            href={`/tricks?collection=${c.id}`}
          >
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-neutral-900">
              {c.coverImage ? (
                <img src={c.coverImage} className="h-full w-full object-cover" />
              ) : null}
            </div>
            <h3 className="mt-2 text-lg font-semibold">{c.title}</h3>
            {c.description && (
              <p className="text-sm opacity-80">{c.description}</p>
            )}
          </a>
        ))}
      </div>
      <a
        className="rounded-lg border border-neutral-700 px-3 py-1"
        href="/collections/create"
      >
        New collection
      </a>
    </div>
  );
}
