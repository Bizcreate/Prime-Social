// app/collections/create/page.tsx
'use client';
import { useState } from 'react';

export default function CreateCollectionPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCover] = useState('');
  const [created, setCreated] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch('/api/collections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, coverImage }),
    });
    const d = await r.json();
    if (r.ok) setCreated(d.id);
  }

  return (
    <div className="mx-auto max-w-xl space-y-3 p-4">
      <h1 className="text-2xl font-bold">New collection</h1>
      <form onSubmit={submit} className="space-y-3">
        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Cover image URL"
          value={coverImage}
          onChange={(e) => setCover(e.target.value)}
        />
        <button className="rounded-lg border border-neutral-700 px-4 py-2 hover:bg-neutral-800">
          Save
        </button>
      </form>
      {created && (
        <p>
          Created ✅{' '}
          <a className="underline" href="/collections">
            View all
          </a>
        </p>
      )}
    </div>
  );
}
