'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from './api';
import { PageHead } from './AdminShell';

function greeting() {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Dhaka' }).format(new Date()));
  if (h < 5) return 'Working late';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

const relTime = (iso) => {
  if (!iso) return '';
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (s < 3600) return rtf.format(-Math.round(s / 60), 'minute');
  if (s < 86400) return rtf.format(-Math.round(s / 3600), 'hour');
  return rtf.format(-Math.round(s / 86400), 'day');
};

export default function Overview() {
  const [status, setStatus] = useState(null);
  const [projects, setProjects] = useState(null);
  const [posts, setPosts] = useState(null);
  const [activity, setActivity] = useState(null);
  const [name, setName] = useState('');

  useEffect(() => {
    api('/status').then(setStatus).catch(() => {});
    api('/projects').then(setProjects).catch(() => setProjects([]));
    api('/posts').then(setPosts).catch(() => setPosts([]));
    api('/site').then((d) => setName(d.profile?.shortName || '')).catch(() => {});
    api('/activity').then(setActivity).catch(() => setActivity({ items: [] }));
  }, []);

  const count = (list, st) => (list ? list.filter((i) => (i.status || 'published') === st).length : '–');
  const drafts = [...(projects || []).map((p) => ({ ...p, c: 'projects' })), ...(posts || []).map((p) => ({ ...p, c: 'posts' }))].filter(
    (i) => i.status === 'draft'
  );
  const sec = status?.security;
  const checks = sec
    ? [
        { ok: sec.password === 'scrypt', label: 'Password stored as an scrypt hash', fix: 'Run npm run studio:setup and use ADMIN_PASSWORD_HASH.' },
        { ok: sec.twoFactor, label: 'Two-factor sign-in (TOTP)', fix: 'Add ADMIN_TOTP_SECRET from npm run studio:setup.' },
        { ok: sec.strongSecret, label: 'Session key (ADMIN_SECRET) is 32+ characters', fix: 'Add ADMIN_SECRET from npm run studio:setup.' },
        { ok: status.mode === 'github' || !sec.production, label: 'Publishing through GitHub', fix: 'Add GITHUB_TOKEN and GITHUB_REPO on Vercel.' },
      ]
    : [];

  return (
    <>
      <PageHead title={`${greeting()}${name ? `, ${name}` : ''}.`} desc="Here's what's on your site right now." />
      <div className="mx-auto max-w-5xl space-y-6 px-5 py-8 md:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Live projects" value={count(projects, 'published')} href="/admin/projects" />
          <Stat label="Live posts" value={count(posts, 'published')} href="/admin/posts" />
          <Stat label="Drafts" value={projects && posts ? drafts.length : '–'} />
          <Stat label="Mode" value={status ? (status.mode === 'github' ? 'GitHub' : 'Local') : '–'} small />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Action href="/admin/posts/new" title="Write a post" desc="Markdown, images, drafts" />
          <Action href="/admin/projects/new" title="Add a project" desc="Case study or archive entry" />
          <Action href="/admin/site" title="Edit site content" desc="Bio, experience, skills, links" />
          <Action href="/admin/layout-editor" title="Arrange the homepage" desc="Move, hide, add and remove sections" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-line bg-bg">
            <header className="border-b border-line px-5 py-4">
              <h2 className="text-sm font-semibold">Security</h2>
              <p className="mt-0.5 text-xs text-muted">Encrypted sessions expire after {sec?.sessionHours ?? 12} hours.</p>
            </header>
            <ul className="divide-y divide-line">
              {checks.map((c) => (
                <li key={c.label} className="flex items-start gap-3 px-5 py-3 text-sm">
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] ${c.ok ? 'bg-fg text-bg' : 'border border-accent text-accent'}`}>
                    {c.ok ? '✓' : '!'}
                  </span>
                  <span>
                    <span className={c.ok ? 'text-fg' : 'text-soft'}>{c.label}</span>
                    {!c.ok && <span className="mt-0.5 block text-xs text-muted">{c.fix}</span>}
                  </span>
                </li>
              ))}
              {!sec && <li className="px-5 py-4 text-sm text-muted">Checking…</li>}
            </ul>
          </section>

          <section className="rounded-xl border border-line bg-bg">
            <header className="border-b border-line px-5 py-4">
              <h2 className="text-sm font-semibold">Recent changes</h2>
              <p className="mt-0.5 text-xs text-muted">Every save is a Git commit, so nothing is ever lost.</p>
            </header>
            <ul className="divide-y divide-line">
              {activity?.items?.map((a) => (
                <li key={a.sha}>
                  <a href={a.url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-4 px-5 py-3 text-sm hover:bg-raised/60">
                    <span className="truncate">{a.message.replace(/^content: /, '')}</span>
                    <span className="shrink-0 font-mono text-[11px] text-muted">{relTime(a.date)}</span>
                  </a>
                </li>
              ))}
              {activity && !activity.items?.length && (
                <li className="px-5 py-4 text-sm text-muted">
                  {activity.mode === 'github' ? 'No changes yet.' : 'History appears here once publishing goes through GitHub.'}
                </li>
              )}
              {!activity && <li className="px-5 py-4 text-sm text-muted">Loading…</li>}
            </ul>
          </section>
        </div>

        {drafts.length > 0 && (
          <section className="rounded-xl border border-line bg-bg">
            <header className="border-b border-line px-5 py-4">
              <h2 className="text-sm font-semibold">Unfinished drafts</h2>
            </header>
            <ul className="divide-y divide-line">
              {drafts.map((d) => (
                <li key={`${d.c}-${d.slug}`}>
                  <Link href={`/admin/${d.c}/${d.slug}`} className="flex items-center justify-between gap-4 px-5 py-3 text-sm hover:bg-raised/60">
                    <span className="truncate">{d.title}</span>
                    <span className="shrink-0 text-xs text-muted">{d.c === 'posts' ? 'Post' : 'Project'}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

function Stat({ label, value, href, small }) {
  const inner = (
    <>
      <p className="text-xs text-muted">{label}</p>
      <p className={`serif mt-2 leading-none ${small ? 'text-3xl' : 'text-5xl'}`}>{value}</p>
    </>
  );
  const cls = 'block rounded-xl border border-line bg-bg p-5 transition-colors';
  return href ? (
    <Link href={href} className={`${cls} hover:border-fg`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function Action({ href, title, desc }) {
  return (
    <Link href={href} className="group flex items-center justify-between rounded-xl border border-line bg-bg p-5 transition-colors hover:border-fg">
      <span>
        <span className="block text-sm font-medium">{title}</span>
        <span className="mt-0.5 block text-xs text-muted">{desc}</span>
      </span>
      <span className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">→</span>
    </Link>
  );
}
