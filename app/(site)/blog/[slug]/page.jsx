import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FadeUp, RiseText } from '@/components/site/motion';
import ReadingProgress from '@/components/site/ReadingProgress';
import { formatDate } from '@/components/site/PostList';
import { getPost, getPosts, getSite, readingTime } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: 'article', title: p.title, description: p.excerpt, publishedTime: p.date, images: p.cover ? [p.cover] : undefined },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const [p, site] = await Promise.all([getPost(slug), getSite()]);
  if (!p) notFound();

  return (
    <article className="pb-24 pt-32 md:pt-44">
      <ReadingProgress />
      <header className="mx-auto max-w-3xl px-5">
        <Link href="/blog" className="link-u font-mono text-xs text-muted hover:text-fg">← All writing</Link>
        <p className="mt-10 font-mono text-xs text-muted">
          {formatDate(p.date)} · {readingTime(p.body)} min read{p.tags?.length ? ` · ${p.tags.join(', ')}` : ''}
        </p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[1] tracking-[-0.02em]">
          <RiseText immediate stagger={0.03} parts={[{ text: p.title }]} />
        </h1>
        {p.excerpt && (
          <FadeUp delay={0.3}>
            <p className="mt-6 text-xl leading-relaxed text-soft">{p.excerpt}</p>
          </FadeUp>
        )}
      </header>

      {p.cover && (
        <FadeUp delay={0.35} className="mx-auto mt-12 max-w-5xl px-5">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-raised">
            <Image src={p.cover} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        </FadeUp>
      )}

      <FadeUp delay={0.4} className="mx-auto mt-12 max-w-2xl px-5">
        <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />
        <div className="mt-20 flex items-center justify-between border-t border-line pt-6 text-sm">
          <span className="text-muted">Written by {site.profile.name}</span>
          <a href={`mailto:${site.profile.email}?subject=${encodeURIComponent(`Re: ${p.title}`)}`} className="link-u font-medium">
            Reply by email
          </a>
        </div>
      </FadeUp>
    </article>
  );
}
