'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from './api';
import { ToastProvider } from './Toast';
import ThemeToggle from '@/components/site/ThemeToggle';

const NAV = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/layout-editor', label: 'Page layout' },
  { href: '/admin/site', label: 'Site content' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/posts', label: 'Blog posts' },
  { href: '/admin/media', label: 'Media' },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [status, setStatus] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api('/status').then(setStatus).catch(() => {});
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
  };

  const active = (href) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));

  return (
    <ToastProvider>
      <div className="min-h-screen bg-raised/40 md:grid md:grid-cols-[240px_1fr]">
        <aside className="border-b border-line bg-bg md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r">
          <div className="flex h-14 items-center justify-between px-5">
            <Link href="/admin" className="flex items-baseline gap-1.5">
              <span className="serif text-xl">Studio</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </Link>
            <button type="button" className="text-sm md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
          <div className={`${open ? 'block' : 'hidden'} md:flex md:h-[calc(100vh-3.5rem)] md:flex-col md:justify-between`}>
            <nav className="space-y-0.5 px-3 py-2">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`block rounded-md px-3 py-2 text-sm transition-colors ${active(n.href) ? 'bg-fg text-bg' : 'text-soft hover:bg-raised hover:text-fg'}`}
                >
                  {n.label}
                </Link>
              ))}
              <a href="/" target="_blank" rel="noreferrer" className="block rounded-md px-3 py-2 text-sm text-soft hover:bg-raised hover:text-fg">
                View site ↗
              </a>
            </nav>
            <div className="space-y-3 border-t border-line p-4">
              {status && (
                <p className="text-xs leading-relaxed text-muted">
                  {status.mode === 'github' ? (
                    <>Publishing to <span className="font-mono text-soft">{status.repo}</span> ({status.branch})</>
                  ) : status.writable ? (
                    <>Local mode: saves go to your files.</>
                  ) : (
                    <span className="text-accent">Saving is off. Add GITHUB_TOKEN on Vercel.</span>
                  )}
                </p>
              )}
              <div className="flex items-center justify-between">
                <button type="button" onClick={logout} className="text-sm text-soft hover:text-accent">Log out</button>
                <ThemeToggle up />
              </div>
            </div>
          </div>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </ToastProvider>
  );
}

export function PageHead({ title, desc, actions }) {
  return (
    <div className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-8">
        <div>
          <h1 className="serif text-3xl leading-none">{title}</h1>
          {desc && <p className="mt-1.5 text-sm text-muted">{desc}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function Button({ children, variant = 'primary', className = '', ...rest }) {
  const styles = {
    primary: 'bg-fg text-bg hover:bg-accent hover:text-accent-ink',
    ghost: 'border border-line text-fg hover:border-fg',
    danger: 'text-muted hover:text-accent',
  };
  return (
    <button
      type="button"
      className={`inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Card({ title, desc, children }) {
  return (
    <section className="rounded-xl border border-line bg-bg">
      {(title || desc) && (
        <header className="border-b border-line px-5 py-4">
          {title && <h2 className="text-sm font-semibold">{title}</h2>}
          {desc && <p className="mt-0.5 text-xs text-muted">{desc}</p>}
        </header>
      )}
      <div className="space-y-4 p-5">{children}</div>
    </section>
  );
}
