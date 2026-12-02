import Link from 'next/link';
import FeaturedPost from './FeaturedPost';
import PostList from './PostList';
import Upcoming from './Upcoming';
import { FadeUp, RiseText } from './motion';
import { splitEmphasis } from '@/lib/markdown';

// The homepage blog section: what I write about, the lead post, then more.
export default function BlogSection({ section, blog, posts }) {
  const lead = posts.find((p) => p.featured) || posts[0];
  const rest = posts.filter((p) => p !== lead).slice(0, 3);
  return (
    <section id="writing" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="display text-balance text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1]">
            <RiseText parts={splitEmphasis(section.heading)} />
          </h2>
          {section.text && <FadeUp className="mt-5 max-w-xl leading-relaxed text-soft md:text-lg">{section.text}</FadeUp>}
        </div>
        <FadeUp delay={0.1} className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium lg:col-span-5 lg:justify-end">
          <Link href="/blog" className="inline-flex h-11 items-center rounded-lg border border-line px-5 transition-colors hover:border-fg">
            All posts
          </Link>
          <a href="/rss.xml" className="link-u text-soft hover:text-fg">Follow by RSS</a>
        </FadeUp>
      </div>

      {blog.topics?.length > 0 && (
        <FadeUp delay={0.15}>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="What I write about">
            {blog.topics.map((t) => (
              <li key={t} className="rounded-md border border-line bg-raised px-3 py-1.5 font-mono text-[13px] text-soft">{t}</li>
            ))}
          </ul>
        </FadeUp>
      )}

      {lead && <FadeUp className="mt-10"><FeaturedPost post={lead} /></FadeUp>}
      {rest.length > 0 && <div className="mt-6"><PostList posts={rest} /></div>}
      <Upcoming blog={blog} className="mt-14" />
    </section>
  );
}
