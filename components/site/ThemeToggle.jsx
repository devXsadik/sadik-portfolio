'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { THEMES } from '@/lib/themes';

const GROUPS = [['Light', THEMES.filter((t) => !t.dark)], ['Dark', THEMES.filter((t) => t.dark)]];

function apply(id) {
  const el = document.documentElement;
  const t = THEMES.find((x) => x.id === id);
  if (t) el.dataset.theme = id;
  else delete el.dataset.theme;
  el.classList.toggle('dark', t ? t.dark : matchMedia('(prefers-color-scheme: dark)').matches);
  window.dispatchEvent(new Event('themechange'));
}

// Opens a panel with every theme. `up` places it above the button (admin).
export default function ThemeToggle({ className = '', up = false }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('system');
  const root = useRef(null);
  const button = useRef(null);
  const name = useId();

  useEffect(() => {
    setCurrent(document.documentElement.dataset.theme || 'system');
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => { if (!document.documentElement.dataset.theme) apply('system'); };
    mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    const key = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    root.current?.querySelector('input:checked')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  const choose = (id) => {
    setCurrent(id);
    try {
      if (id === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', id);
    } catch {}
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || still) return apply(id);
    document.startViewTransition(() => apply(id));
  };

  const option = (id, label, swatch) => (
    <label key={id} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-soft hover:bg-raised hover:text-fg has-[:checked]:bg-raised has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
      <input type="radio" name={name} className="sr-only" checked={current === id} onChange={() => choose(id)} />
      {swatch}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {current === id && <span aria-hidden className="text-accent">✓</span>}
    </label>
  );
  const chip = (t) => (
    <span aria-hidden className="flex h-5 w-8 shrink-0 items-center justify-center gap-[3px] rounded border" style={{ background: t.bg, borderColor: t.line }}>
      {[t.fg, t.accent, t.gold].map((c, i) => <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />)}
    </span>
  );

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Choose a colour theme"
        className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm text-soft transition-colors hover:border-fg hover:text-fg"
      >
        <span aria-hidden className="flex -space-x-1">
          <span className="h-3 w-3 rounded-full bg-fg ring-2 ring-bg" />
          <span className="h-3 w-3 rounded-full bg-accent ring-2 ring-bg" />
          <span className="h-3 w-3 rounded-full bg-gold ring-2 ring-bg" />
        </span>
        Theme
      </button>
      {open && (
        <fieldset
          data-lenis-prevent
          className={`theme-panel z-50 max-h-[min(70svh,560px)] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg p-3 shadow-2xl shadow-black/20 ${up ? 'absolute bottom-full right-0 mb-2 w-52' : 'fixed inset-x-4 top-[4.5rem] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[26rem]'}`}
        >
          <legend className="sr-only">Colour theme</legend>
          {option('system', 'Match my system', <span aria-hidden className="h-5 w-8 shrink-0 rounded border border-line" style={{ background: 'linear-gradient(105deg,#fff 50%,#0c1110 50%)' }} />)}
          {GROUPS.map(([label, list]) => (
            <div key={label} className="mt-2 border-t border-line pt-2">
              <p className="px-2 py-1 text-xs text-muted">{label}</p>
              <div className={up ? 'grid' : 'grid grid-cols-2'}>{list.map((t) => option(t.id, t.name, chip(t)))}</div>
            </div>
          ))}
        </fieldset>
      )}
    </div>
  );
}
