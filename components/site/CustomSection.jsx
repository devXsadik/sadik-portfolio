import { FadeUp, RiseText } from './motion';
import Spotlight from './Spotlight';
import { isExternal, safeUrl } from '@/lib/site-defaults';
import { renderMarkdown, splitEmphasis } from '@/lib/markdown';

// A section added from the admin: heading, text, picture, button and cards,
// each of them optional.
export default function CustomSection({ section: s }) {
  const url = s.buttonUrl ? safeUrl(s.buttonUrl) : '';
  const cards = (s.items || []).filter((i) => i.title || i.text);
  return (
    <section id={s.id} className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <div className={s.image ? 'grid items-center gap-12 lg:grid-cols-12' : ''}>
        <div className={s.image ? 'lg:col-span-6' : 'max-w-3xl'}>
          {s.heading && (
            <h2 className="display text-balance text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1]">
              <RiseText parts={splitEmphasis(s.heading)} />
            </h2>
          )}
          {s.text && (
            <FadeUp className="mt-6">
              <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(s.text) }} />
            </FadeUp>
          )}
          {s.buttonLabel && url && (
            <FadeUp delay={0.1} className="mt-8">
              <a
                href={url}
                target={isExternal(url) ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-lg bg-accent px-6 font-medium text-accent-ink transition-opacity hover:opacity-85"
              >
                {s.buttonLabel}
              </a>
            </FadeUp>
          )}
        </div>
        {s.image && (
          <FadeUp className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt="" loading="lazy" decoding="async" className="w-full rounded-2xl border border-line" />
          </FadeUp>
        )}
      </div>
      {cards.length > 0 && (
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <FadeUp as="li" key={i} delay={i * 0.06}>
              <Spotlight className="h-full rounded-2xl border border-line bg-bg p-7 transition-colors duration-500 hover:border-accent">
                <h3 className="display text-xl">{c.title}</h3>
                {c.text && <p className="mt-3 leading-relaxed text-soft">{c.text}</p>}
              </Spotlight>
            </FadeUp>
          ))}
        </ul>
      )}
    </section>
  );
}
