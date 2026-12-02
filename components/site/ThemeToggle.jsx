'use client';
import { useEffect, useState } from 'react';

export default function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(null);
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);

  const toggle = () => {
    const next = !dark;
    const apply = () => {
      document.documentElement.classList.toggle('dark', next);
      try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
      setDark(next);
    };
    // Cross-fade the whole page where the browser supports it.
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(apply);
    } else apply();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`group relative grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-fg ${className}`}
    >
      <span className="relative block h-3.5 w-3.5 overflow-hidden rounded-full border border-fg">
        <span className={`absolute inset-y-0 left-0 w-1/2 bg-fg transition-transform duration-500 ease-out-expo ${dark ? 'translate-x-full' : ''}`} />
      </span>
    </button>
  );
}
