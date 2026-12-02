import Link from 'next/link';
import PostCover from './PostCover';
import { formatDate } from './PostList';

export default function FeaturedPost({ post: p, priority = false }) {
  return (
    <Link href={`/blog/${p.slug}`} className="group grid overflow-hidden rounded-2xl border border-line bg-raised transition-colors duration-500 hover:border-accent md:grid-cols-2">
      <PostCover post={p} priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/10] md:aspect-auto md:min-h-[22rem]" />
      <span className="flex flex-col justify-between gap-8 p-6 md:p-9">
        <span className="font-mono text-[13px] text-muted">
          {formatDate(p.date)}, {p.minutes} min read
        </span>
        <span>
          <span className="display kinetic block text-[clamp(1.6rem,2.6vw,2.5rem)] leading-[1.08]">{p.title}</span>
          {p.excerpt && <span className="mt-4 block leading-relaxed text-soft">{p.excerpt}</span>}
        </span>
        <span className="font-medium text-accent">
          Read the post{' '}
          <span aria-hidden className="inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-2">→</span>
        </span>
      </span>
    </Link>
  );
}
