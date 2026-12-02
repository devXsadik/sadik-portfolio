import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CopyLink from '@/components/site/CopyLink';
import { FadeUp, RiseText } from '@/components/site/motion';
import ReadingProgress from '@/components/site/ReadingProgress';
import { formatDate } from '@/components/site/PostList';
import { getPost, getPosts, getSite, readingTime } from '@/lib/content';
import { headings, renderMarkdown } from '@/lib/markdown';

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

function Neighbour({ post, label, right }) {
  if (!post) return <span />;
  return (
    <Link href={`/blog/${post.slug}`} className={`group rounded-2xl border border-line p-6 transition-colors hover:border-accent ${right ? 'sm:text-right' : ''}`}>
      <span className="text-sm text-muted">{label}</span>
      <span className="display kinetic mt-2 block text-xl leading-snug">{post.title}</span>
    </Link>
  );
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const [posts, site] = await Promise.all([getPosts(), getSite()]);
  const at = posts.findIndex((x) => x.slug === slug);
  const p = posts[at];
  if (!p) notFound();
  const newer = posts[at - 1];
  const older = posts[at + 1];
  const toc = headings(p.body);

  return (
    <article className="pb-24 pt-32 md:pt-44">
      <ReadingProgress />
      <header className="mx-auto max-w-3xl px-5">
        <Link href="/blog" className="link-u font-mono text-xs text-muted hover:text-fg">← All posts</Link>
        <p className="mt-10 font-mono text-xs text-muted">
          {formatDate(p.date)} · {readingTime(p.body)} min read{p.tags?.length ? ` · ${p.tags.join(', ')}` : ''}
        </p>
        <h1 className="display mt-4 text-balance text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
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
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-raised">
            <Image src={p.cover} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" unoptimized={/^https?:/.test(p.cover)} className="object-cover" />
          </div>
        </FadeUp>
      )}

      <div className="mx-auto mt-12 max-w-3xl px-5">
        {toc.length > 2 && (
          <nav aria-label="On this page" className="mb-12 rounded-2xl border border-line bg-raised p-6">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 space-y-1.5">
              {toc.map((h, i) => <li key={i}><a href={`#${h.id}`} className="link-u text-soft hover:text-fg">{h.text}</a></li>)}
            </ul>
          </nav>
        )}
        <FadeUp delay={0.4}>
          <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />
        </FadeUp>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm">
          <span className="text-muted">Written by {site.profile.name}</span>
          <span className="flex gap-6">
            <CopyLink className="link-u font-medium" />
            <a href={`mailto:${site.profile.email}?subject=${encodeURIComponent(`Re: ${p.title}`)}`} className="link-u font-medium">Reply by email</a>
          </span>
        </div>
        {(newer || older) && (
          <nav aria-label="More posts" className="mt-12 grid gap-4 sm:grid-cols-2">
            <Neighbour post={older} label="Older post" />
            <Neighbour post={newer} label="Newer post" right />
          </nav>
        )}
      </div>
    </article>
  );
}
