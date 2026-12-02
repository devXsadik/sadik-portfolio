import PostList from '@/components/site/PostList';
import { RiseText } from '@/components/site/motion';
import { getPosts } from '@/lib/content';

export const metadata = { title: 'Writing', description: 'Notes on building for the web.' };

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-36 md:px-10 md:pt-48">
      <p className="label">Writing · {posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
      <h1 className="serif mt-4 text-[clamp(3rem,9vw,9rem)] leading-[0.92] tracking-[-0.03em]">
        <RiseText immediate parts={[{ text: 'Notes from the ' }, { em: true, text: 'workbench.' }]} />
      </h1>
      <div className="mt-16 border-t border-line">
        <PostList posts={posts} />
      </div>
    </section>
  );
}
