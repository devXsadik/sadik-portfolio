'use client';
import { useEffect, useRef, useState } from 'react';
import { api, previewSrc, upload } from './api';
import { Button, PageHead } from './AdminShell';
import { useToast } from './Toast';

export default function MediaLibrary() {
  const toast = useToast();
  const ref = useRef(null);
  const [items, setItems] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api('/upload').then(setItems).catch((e) => { setItems([]); toast(e.message, 'error'); });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, []);

  const add = async (files) => {
    setBusy(true);
    try {
      // One at a time: each upload is its own commit.
      for (const f of files) await upload(f);
      toast('Uploaded.');
    } catch (e) {
      toast(e.message, 'error');
    }
    await load();
    setBusy(false);
  };
  const copy = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      toast('Path copied.');
    } catch {
      toast('Could not copy.', 'error');
    }
  };
  const remove = async (url) => {
    if (!confirm(`Delete ${url}?`)) return;
    try {
      await api('/upload', { method: 'DELETE', body: { url } });
      setItems((l) => l.filter((x) => x !== url));
      toast('Deleted.');
    } catch (e) {
      toast(e.message, 'error');
    }
  };

  return (
    <>
      <PageHead title="Media" desc="Images and PDFs you have uploaded." actions={<Button onClick={() => ref.current?.click()} disabled={busy}>{busy ? 'Uploading…' : 'Upload'}</Button>} />
      <input ref={ref} type="file" multiple accept="image/*,application/pdf" className="hidden" onChange={(e) => { const f = [...e.target.files]; e.target.value = ''; if (f.length) add(f); }} />
      <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        {!items && <p className="text-sm text-muted">Loading…</p>}
        {items?.length === 0 && <p className="rounded-xl border border-dashed border-line p-10 text-center text-sm text-muted">Nothing uploaded yet. Upload a picture here, or paste one into a post.</p>}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items?.map((url) => (
            <li key={url} className="overflow-hidden rounded-xl border border-line bg-bg">
              {url.endsWith('.pdf') ? (
                <span className="grid aspect-[16/10] place-items-center bg-raised font-mono text-sm text-muted">PDF</span>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previewSrc(url)} alt="" loading="lazy" className="aspect-[16/10] w-full bg-raised object-contain" />
              )}
              <div className="p-3">
                <p className="truncate font-mono text-xs text-soft" title={url}>{url.replace('/uploads/', '')}</p>
                <div className="mt-2 flex gap-3 text-xs">
                  <button type="button" onClick={() => copy(url)} className="hover:text-accent">Copy path</button>
                  <button type="button" onClick={() => remove(url)} className="text-muted hover:text-accent">Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
