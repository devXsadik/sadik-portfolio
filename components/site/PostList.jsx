import Link from 'next/link';
import { FadeUp } from './motion';

export function formatDate(d) {
  if (!d) return '';
  const date = new Date(`${d}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return d;
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export default function PostList({ posts }) {
  if (!posts.length) {
    return <p className="py-10 text-muted">Nothing published yet. Soon.</p>;
  }
  return (
    <ul>
      {posts.map((p, i) => (
        <FadeUp as="li" key={p.slug} delay={i * 0.05} y={14}>
          <Link href={`/blog/${p.slug}`} className="group grid gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-6">
            <span className="font-mono text-xs text-muted md:col-span-2 md:pt-2">{formatDate(p.date)}</span>
            <span className="md:col-span-7">
              <span className="display block text-3xl leading-tight transition-colors duration-300 group-hover:text-accent md:text-4xl">
                {p.title}
              </span>
              {p.excerpt && <span className="mt-2 block max-w-xl text-soft">{p.excerpt}</span>}
            </span>
            <span className="font-mono text-xs text-muted md:col-span-3 md:pt-2 md:text-right">
              {(p.tags || []).join(', ')}
              <span className="ml-3 inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </FadeUp>
      ))}
    </ul>
  );
}
