import BlogIndex from '@/components/site/BlogIndex';
import Upcoming from '@/components/site/Upcoming';
import { FadeUp, RiseText } from '@/components/site/motion';
import { getPosts, getSite, withMinutes } from '@/lib/content';
import { splitEmphasis } from '@/lib/markdown';

export async function generateMetadata() {
  const { blog } = await getSite();
  return {
    title: 'Blog',
    description: blog.text,
    alternates: { canonical: '/blog', types: { 'application/rss+xml': '/rss.xml' } },
  };
}

export default async function BlogPage() {
  const [posts, { blog }] = await Promise.all([getPosts(), getSite()]);
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-36 md:px-10 md:pb-32 md:pt-48">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="display text-[clamp(2.6rem,6.5vw,6rem)] leading-[1] lg:col-span-8">
          <RiseText immediate parts={splitEmphasis(blog.heading)} />
        </h1>
        <FadeUp delay={0.2} className="lg:col-span-4">
          <p className="max-w-md leading-relaxed text-soft md:text-lg">{blog.text}</p>
          <a href="/rss.xml" className="link-u mt-4 inline-block text-sm font-medium">Follow by RSS</a>
        </FadeUp>
      </div>
      <div className="mt-14 md:mt-20">
        <BlogIndex posts={posts.map(withMinutes)} />
      </div>
      <Upcoming blog={blog} className="mt-20" />
    </section>
  );
}
