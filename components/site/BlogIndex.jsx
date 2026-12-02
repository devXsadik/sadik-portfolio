'use client';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import FeaturedPost from './FeaturedPost';
import PostList from './PostList';
import { EASE } from './motion';

// Every post, with a search box and tag filter. The lead post steps aside as
// soon as the visitor starts narrowing things down.
export default function BlogIndex({ posts }) {
  const [tag, setTag] = useState('');
  const [q, setQ] = useState('');
  const tags = useMemo(() => {
    const n = new Map();
    posts.forEach((p) => (p.tags || []).forEach((t) => n.set(t, (n.get(t) || 0) + 1)));
    return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [posts]);

  const query = q.trim().toLowerCase();
  const filtering = Boolean(tag || query);
  const lead = posts.find((p) => p.featured) || posts[0];
  const shown = filtering
    ? posts.filter((p) => (!tag || p.tags?.includes(tag)) && (!query || `${p.title} ${p.excerpt || ''} ${(p.tags || []).join(' ')}`.toLowerCase().includes(query)))
    : posts.filter((p) => p !== lead);

  if (!posts.length) return <p className="border-t border-line py-12 text-soft">The first post is on its way.</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by tag">
          {[['', posts.length], ...tags].map(([t, n]) => (
            <button
              key={t || 'all'}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors duration-300 ${tag === t ? 'text-bg' : 'text-soft hover:text-fg'}`}
            >
              {tag === t && <motion.span layoutId="blog-tag" className="absolute inset-0 rounded-lg bg-fg" transition={{ duration: 0.45, ease: EASE }} />}
              <span className="relative">{t || 'All posts'} <span className="ml-1 font-mono text-[12px] opacity-70">{n}</span></span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search posts"
          aria-label="Search posts"
          className="h-11 w-full rounded-lg border border-line bg-bg px-4 text-fg placeholder:text-muted focus:border-accent focus:outline-none sm:w-64"
        />
      </div>

      {!filtering && lead && <div className="mt-8"><FeaturedPost post={lead} priority /></div>}
      {(filtering || shown.length > 0) && (
        <div className="mt-4" aria-live="polite">
          {shown.length ? (
            <PostList posts={shown} />
          ) : (
            <p className="py-12 text-soft">
              No posts match.{' '}
              <button type="button" onClick={() => { setTag(''); setQ(''); }} className="underline underline-offset-4 hover:text-accent">Show all posts</button>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
