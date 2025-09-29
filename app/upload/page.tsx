// app/upload/page.tsx
'use client';

import { useState } from 'react';
import { z } from 'zod';
import { trickSchema, contentTypeEnum, boardStyleEnum } from '@/lib/validate';
import { useAccount } from 'wagmi';

export default function UploadPage() {
  const { address } = useAccount();

  const [form, setForm] = useState({
    title: '',
    contentType: 'trick' as z.infer<typeof contentTypeEnum>,
    boardStyle: 'skateboard' as z.infer<typeof boardStyleEnum>,
    stance: 'regular',
    difficulty: 'beginner',
    tags: '',
    videoUrl: '',
    coverImage: '',
    lesson: '',
    mintEnabled: false,
    mintChain: 'zora' as 'zora' | 'apechain',
    priceEth: '',
    maxSupply: '',
    perks: '',
    collectionId: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        contentType: form.contentType,
        boardStyle: form.boardStyle,
        stance: form.stance as any,
        difficulty: form.difficulty as any,
        tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
        videoUrl: form.videoUrl,
        coverImage: form.coverImage || undefined,
        lesson:
          form.contentType === 'social'
            ? []
            : form.lesson
                .split('\n')
                .map((t, i) => ({ step: i + 1, text: t.trim() }))
                .filter((s) => s.text.length > 0),
        authorAddress: address || undefined,
        mint: form.mintEnabled
          ? {
              enabled: true,
              chain: form.mintChain,
              priceEth: form.priceEth || undefined,
              maxSupply: form.maxSupply ? Number(form.maxSupply) : undefined,
              perks: form.perks || undefined,
            }
          : { enabled: false, chain: 'zora' },
        collectionId: form.collectionId || undefined,
      };

      const parsed = trickSchema.parse(payload);
      const res = await fetch('/api/tricks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });
      if (!res.ok) throw new Error('Failed to save');
      const data = (await res.json()) as { id: string };
      setCreatedId(data.id);
    } catch (err) {
      if (err instanceof z.ZodError)
        setError(err.errors.map((e) => e.message).join(', '));
      else if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Create post</h1>
      <form onSubmit={submit} className="space-y-3">
        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm opacity-80">Content type</label>
            <select
              className="w-full rounded-lg bg-neutral-900 p-3"
              value={form.contentType}
              onChange={(e) => setForm({ ...form, contentType: e.target.value as any })}
            >
              <option value="social">Social Post</option>
              <option value="trick">Trick Sharing</option>
              <option value="lesson">Learning to Board</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-sm opacity-80">Board style</label>
            <select
              className="w-full rounded-lg bg-neutral-900 p-3"
              value={form.boardStyle}
              onChange={(e) => setForm({ ...form, boardStyle: e.target.value as any })}
            >
              <option>skateboard</option>
              <option>longboard</option>
              <option>surfboard</option>
              <option>snowboard</option>
              <option>wakeboard</option>
              <option>freebord</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <select
            className="rounded-lg bg-neutral-900 p-3"
            value={form.stance}
            onChange={(e) => setForm({ ...form, stance: e.target.value })}
          >
            <option>regular</option>
            <option>goofy</option>
            <option>switch</option>
            <option>nollie</option>
            <option>fakie</option>
          </select>
          <select
            className="rounded-lg bg-neutral-900 p-3"
            value={form.difficulty}
            onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
          >
            <option>beginner</option>
            <option>intermediate</option>
            <option>advanced</option>
            <option>pro</option>
          </select>
        </div>

        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Comma tags (e.g., street,flat)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />
        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Video URL (mp4 or YouTube)"
          value={form.videoUrl}
          onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
        />
        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Cover image URL (optional)"
          value={form.coverImage}
          onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
        />
        <textarea
          className="h-40 w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Lesson steps (one per line; ignored for Social)"
          value={form.lesson}
          onChange={(e) => setForm({ ...form, lesson: e.target.value })}
        />

        <div className="rounded-2xl border border-neutral-800 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Mint options</h3>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.mintEnabled}
                onChange={(e) => setForm({ ...form, mintEnabled: e.target.checked })}
              />
              Enable
            </label>
          </div>
          {form.mintEnabled && (
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              <select
                className="rounded-lg bg-neutral-900 p-3"
                value={form.mintChain}
                onChange={(e) => setForm({ ...form, mintChain: e.target.value as any })}
              >
                <option value="zora">Zora</option>
                <option value="apechain">ApeChain</option>
              </select>
              <input
                className="rounded-lg bg-neutral-900 p-3"
                placeholder="Price in ETH (e.g., 0.0007)"
                value={form.priceEth}
                onChange={(e) => setForm({ ...form, priceEth: e.target.value })}
              />
              <input
                className="rounded-lg bg-neutral-900 p-3"
                placeholder="Max supply (blank = open)"
                value={form.maxSupply}
                onChange={(e) => setForm({ ...form, maxSupply: e.target.value })}
              />
              <input
                className="md:col-span-3 rounded-lg bg-neutral-900 p-3"
                placeholder="Perks (e.g., PMBC discount / gated lesson)"
                value={form.perks}
                onChange={(e) => setForm({ ...form, perks: e.target.value })}
              />
            </div>
          )}
        </div>

        <input
          className="w-full rounded-lg bg-neutral-900 p-3"
          placeholder="Collection ID (optional)"
          value={form.collectionId}
          onChange={(e) => setForm({ ...form, collectionId: e.target.value })}
        />

        <button
          disabled={loading}
          className="rounded-lg border border-neutral-700 px-4 py-2 hover:bg-neutral-800 disabled:opacity-50"
        >
          {loading ? 'Saving…' : 'Save'}
        </button>
        {error && <p className="text-red-400">{error}</p>}
      </form>

      {createdId && (
        <div className="mt-6 space-y-2 rounded-xl border border-neutral-800 p-4">
          <p>Post created ✅</p>
          <div className="flex gap-2">
            <a className="rounded-lg border border-neutral-700 px-3 py-1" href={`/tricks#${createdId}`}>
              View
            </a>
            <a className="rounded-lg border border-neutral-700 px-3 py-1" href={`/frames/trick/${createdId}`}>
              Frame
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
