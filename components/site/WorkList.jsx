'use client';
import Link from 'next/link';
import { useState } from 'react';
import { FadeUp } from './motion';
import ProjectCover from './ProjectCover';
import HoverPreview from './HoverPreview';

// Index-style project list. On desktop a preview of the hovered project
// follows the cursor; on touch screens each row shows its cover inline.
export default function WorkList({ projects, start = 1 }) {
  const [active, setActive] = useState(null);
  const current = projects.find((p) => p.slug === active);

  return (
    <div onMouseLeave={() => setActive(null)} className="relative">
      <ul>
        {projects.map((p, i) => (
          <FadeUp as="li" key={p.slug} delay={i * 0.05} y={16}>
            <Link
              href={`/work/${p.slug}`}
              onMouseEnter={() => setActive(p.slug)}
              onFocus={() => setActive(p.slug)}
              onBlur={() => setActive(null)}
              className="group relative grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b border-line py-6 md:py-8"
            >
              <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">{String(start + i).padStart(2, '0')}</span>
              <span className="col-span-10 md:col-span-6">
                <span className="display block text-[clamp(1.9rem,4.4vw,4rem)] leading-[1] transition-transform duration-700 ease-out-expo group-hover:translate-x-3 md:group-hover:translate-x-5">
                  {p.title}
                </span>
                <span className="mt-3 block max-w-lg text-sm leading-relaxed text-muted">{p.summary}</span>
              </span>
              <span className="col-span-10 col-start-3 text-sm text-soft md:col-span-3 md:col-start-auto">
                {p.category}
                {p.context && <span className="mt-1 block text-xs text-muted">{p.context}</span>}
              </span>
              <span className="hidden text-right font-mono text-xs text-muted md:col-span-2 md:block">
                {p.year}
                <span className="ml-3 inline-block -translate-x-2 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100">
                  →
                </span>
              </span>
              <ProjectCover project={p} sizes="100vw" className="col-span-12 mt-2 aspect-[16/10] rounded-[3px] md:hidden" />
            </Link>
          </FadeUp>
        ))}
      </ul>
      <HoverPreview project={current} label="Read the case study" />
    </div>
  );
}
