import { FadeUp } from './motion';

// Posts still to be written. Edited in the admin under Site content, Blog.
export default function Upcoming({ blog, className = '' }) {
  const items = (blog.upcoming || []).filter((u) => u.title);
  if (!items.length) return null;
  return (
    <div className={className}>
      <h3 className="display text-xl">{blog.upcomingTitle}</h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {items.map((u, i) => (
          <FadeUp as="li" key={i} delay={i * 0.07} y={16} className="rounded-2xl border border-dashed border-line p-6">
            <p className="font-medium leading-snug">{u.title}</p>
            {u.topic && <p className="mt-2 text-sm text-muted">{u.topic}</p>}
          </FadeUp>
        ))}
      </ul>
    </div>
  );
}
