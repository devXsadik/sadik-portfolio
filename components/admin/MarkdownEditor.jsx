'use client';
import { useMemo, useRef, useState } from 'react';
import { renderMarkdown } from '@/lib/markdown';
import { previewHtml, upload } from './api';
import { useToast } from './Toast';

const TOOLS = [
  { label: 'H2', title: 'Heading', wrap: ['## ', ''], line: true },
  { label: 'B', title: 'Bold', wrap: ['**', '**'] },
  { label: 'I', title: 'Italic', wrap: ['*', '*'] },
  { label: 'Link', title: 'Link', wrap: ['[', '](https://)'] },
  { label: '• List', title: 'Bulleted list', wrap: ['- ', ''], line: true },
  { label: '1. List', title: 'Numbered list', wrap: ['1. ', ''], line: true },
  { label: '“ Quote', title: 'Quote', wrap: ['> ', ''], line: true },
  { label: '</>', title: 'Code', wrap: ['`', '`'] },
  { label: '```', title: 'Code block', wrap: ['```\n', '\n```'], line: true },
];

export default function MarkdownEditor({ value = '', onChange, label = 'Content' }) {
  const ref = useRef(null);
  const fileRef = useRef(null);
  const toast = useToast();
  const [tab, setTab] = useState('write');
  const html = useMemo(() => (tab !== 'write' ? previewHtml(renderMarkdown(value)) : ''), [value, tab]);
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  const insert = (before, after = '', line = false) => {
    const el = ref.current;
    if (!el) return;
    let { selectionStart: s, selectionEnd: e } = el;
    let prefix = before;
    if (line && s > 0 && value[s - 1] !== '\n') prefix = `\n${before}`;
    const sel = value.slice(s, e);
    const next = value.slice(0, s) + prefix + sel + after + value.slice(e);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = s + prefix.length;
      el.selectionEnd = s + prefix.length + sel.length;
    });
  };

  const uploadImage = async (file) => {
    if (!file) return;
    toast('Uploading image…');
    try {
      const r = await upload(file);
      const el = ref.current;
      const before = el ? value.slice(0, el.selectionStart) : value;
      const gap = !before ? '' : before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
      insert(`${gap}![${file.name.replace(/\.[^.]+$/, '').replace(/[[\]]/g, '')}](${r.url})\n`, '');
    } catch (e) {
      toast(e.message, 'error');
    }
  };

  const onKey = (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key === 'b') { e.preventDefault(); insert('**', '**'); }
    if (mod && e.key === 'i') { e.preventDefault(); insert('*', '*'); }
    if (mod && e.key === 'k') { e.preventDefault(); insert('[', '](https://)'); }
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs font-medium text-soft">{label}</span>
        <div className="flex rounded-md border border-line p-0.5 text-xs">
          {['write', 'split', 'preview'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded px-2.5 py-1 capitalize ${tab === t ? 'bg-fg text-bg' : 'text-soft hover:text-fg'} ${t === 'split' ? 'hidden lg:block' : ''}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="flex flex-wrap gap-0.5 border-b border-line bg-raised px-2 py-1.5">
          {TOOLS.map((t) => (
            <button
              key={t.title}
              type="button"
              title={t.title}
              onClick={() => insert(t.wrap[0], t.wrap[1], t.line)}
              className="rounded px-2 py-1 font-mono text-xs text-soft hover:bg-bg hover:text-fg"
            >
              {t.label}
            </button>
          ))}
          <button type="button" onClick={() => fileRef.current?.click()} className="rounded px-2 py-1 font-mono text-xs text-soft hover:bg-bg hover:text-fg">
            + Image
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => uploadImage(e.target.files?.[0])} />
          <span className="ml-auto self-center px-2 font-mono text-[11px] text-muted">{words} words</span>
        </div>
        <div className={`grid ${tab === 'split' ? 'lg:grid-cols-2' : ''}`}>
          {tab !== 'preview' && (
            <textarea
              ref={ref}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={onKey}
              onPaste={(e) => {
                const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith('image/'));
                if (f) { e.preventDefault(); uploadImage(f); }
              }}
              onDrop={(e) => {
                const f = [...(e.dataTransfer?.files || [])].find((x) => x.type.startsWith('image/'));
                if (f) { e.preventDefault(); uploadImage(f); }
              }}
              spellCheck
              placeholder="Write in Markdown. ## for headings, **bold**, - lists. Paste or drop images straight in."
              className="min-h-[460px] w-full resize-y bg-bg p-4 font-mono text-[13px] leading-relaxed text-fg outline-none"
            />
          )}
          {tab !== 'write' && (
            <div className={`prose-site min-h-[460px] overflow-auto bg-bg p-6 ${tab === 'split' ? 'border-l border-line' : ''}`} dangerouslySetInnerHTML={{ __html: html || '<p style="opacity:.5">Nothing to preview yet.</p>' }} />
          )}
        </div>
      </div>
    </div>
  );
}
