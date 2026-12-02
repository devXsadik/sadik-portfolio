import Image from 'next/image';

// The post's picture, or its opening lines drawn as a small Markdown file.
export default function PostCover({ post, sizes = '100vw', priority = false, className = '' }) {
  if (post.cover) {
    return (
      <span className={`relative block overflow-hidden bg-raised ${className}`}>
        <Image src={post.cover} alt="" fill sizes={sizes} priority={priority} unoptimized={/^https?:/.test(post.cover)} className="object-cover" />
      </span>
    );
  }
  return (
    <span aria-hidden className={`relative block overflow-hidden bg-accent ${className}`}>
      <span className="dots absolute inset-0 text-accent-ink opacity-20" />
      <span className="absolute inset-x-[9%] -bottom-3 top-[15%] flex flex-col overflow-hidden rounded-xl bg-bg font-mono text-[clamp(11px,1vw,14px)] text-fg shadow-2xl shadow-black/30 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
        <span className="flex items-center gap-2 border-b border-line bg-raised px-4 py-2.5 text-muted">
          <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
          <span className="truncate">{post.slug}.md</span>
        </span>
        <span className="block p-4 leading-relaxed md:p-5">
          <span className="block font-semibold"><span className="text-accent"># </span>{post.title}</span>
          <span className="mt-3 block text-soft">{post.excerpt}</span>
          {post.tags?.length > 0 && <span className="mt-3 block text-muted">tags: [{post.tags.join(', ')}]</span>}
        </span>
      </span>
    </span>
  );
}
