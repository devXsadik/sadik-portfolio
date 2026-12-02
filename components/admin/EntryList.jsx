'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { api, previewSrc, savedMessage } from './api';
import { Button, PageHead } from './AdminShell';
import { CONFIG } from './collections';
import { useToast } from './Toast';
import { useEditorKeys } from './useEditor';

export default function EntryList({ collection }) {
  const cfg = CONFIG[collection];
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');

  const [moved, setMoved] = useState(false);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  useEditorKeys({ dirty: moved, onSave: () => moved && saveOrder() });

  const sorted = (list) => [...list].sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || String(b.year).localeCompare(String(a.year)));
  // Moving past hidden rows would be confusing, so only in the full list.
  const canMove = collection === 'projects' && filter === 'all' && !q;
  const move = (i, d) => {
    const next = sorted(items);
    if (!next[i + d]) return;
    [next[i], next[i + d]] = [next[i + d], next[i]];
    setItems(next.map((x, n) => ({ ...x, order: n + 1 })));
    setMoved(true);
  };
  const saveOrder = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const r = await api(`/${collection}`, { method: 'PUT', body: { order: sorted(items).map((x) => x.slug) } });
      setMoved(false);
      toast(savedMessage(r));
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    api(`/${collection}`).then(setItems).catch((e) => setError(e.message));
  }, [collection]);

  const shown = useMemo(() => {
    if (!items) return [];
    let list = collection === 'posts' ? [...items].sort((a, b) => String(b.date).localeCompare(String(a.date))) : sorted(items);
    if (filter !== 'all') list = list.filter((i) => (i.status || 'published') === filter);
    if (q) list = list.filter((i) => `${i.title} ${i.slug} ${(i.tags || i.tech || []).join(' ')}`.toLowerCase().includes(q.toLowerCase()));
    return list;
  }, [items, q, filter, collection]);

  return (
    <>
      <PageHead
        title={cfg.title}
        desc={cfg.desc}
        actions={
          <>
          {moved && <Button variant="ghost" onClick={saveOrder} disabled={saving}>{saving ? 'Saving…' : 'Save order'}</Button>}
          <Link href={`/admin/${collection}/new`} className="inline-flex h-9 items-center rounded-md bg-fg px-4 text-sm font-medium text-bg hover:bg-accent hover:text-accent-ink">
            New {cfg.singular}
          </Link>
          </>
        }
      />
      <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            className="h-9 w-full max-w-xs rounded-md border border-line bg-bg px-3 text-sm outline-none focus:border-fg"
          />
          <div className="flex rounded-md border border-line bg-bg p-0.5 text-xs">
            {['all', 'published', 'draft'].map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} className={`rounded px-3 py-1.5 capitalize ${filter === f ? 'bg-fg text-bg' : 'text-soft'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="rounded-md border border-accent/40 p-4 text-sm text-accent">{error}</p>}
        {!items && !error && <ListSkeleton />}
        {items && (
          <div className="overflow-hidden rounded-xl border border-line bg-bg">
            {shown.length === 0 && (
              <p className="p-8 text-center text-sm text-muted">
                {items.length === 0 ? `No ${cfg.title.toLowerCase()} yet.` : 'Nothing matches.'}
              </p>
            )}
            {shown.map((item, i) => (
              <div key={item.slug} className="flex items-center border-b border-line transition-colors last:border-b-0 hover:bg-raised/60">
              {canMove && (
                <span className="flex flex-col pl-3 text-xs text-muted">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${item.title} up`} className="rounded px-2 py-1 hover:text-fg disabled:opacity-30">↑</button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === shown.length - 1} aria-label={`Move ${item.title} down`} className="rounded px-2 py-1 hover:text-fg disabled:opacity-30">↓</button>
                </span>
              )}
              <Link
                href={`/admin/${collection}/${item.slug}`}
                className="flex min-w-0 flex-1 items-center gap-4 px-5 py-4"
              >
                {item.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewSrc(item.cover)} alt="" className="h-10 w-14 shrink-0 rounded border border-line object-cover" />
                ) : (
                  <span className="h-10 w-14 shrink-0 rounded border border-dashed border-line" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{item.title}</p>
                  <p className="truncate font-mono text-xs text-muted">
                    /{collection === 'posts' ? 'blog' : 'work'}/{item.slug} · {collection === 'posts' ? item.date : item.year} · {item.words} words
                  </p>
                </div>
                {item.featured && <span className="hidden rounded-full border border-line px-2 py-0.5 text-[11px] text-soft sm:inline">Featured</span>}
                <span className={`rounded-full px-2 py-0.5 text-[11px] ${item.status === 'draft' ? 'bg-raised text-muted' : 'bg-accent/10 text-accent'}`}>
                  {item.status === 'draft' ? 'Draft' : 'Live'}
                </span>
              </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function ListSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-b-0">
          <span className="h-10 w-14 animate-pulse rounded bg-raised" />
          <span className="h-4 w-1/3 animate-pulse rounded bg-raised" />
        </div>
      ))}
    </div>
  );
}
