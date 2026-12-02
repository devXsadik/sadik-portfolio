'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from './motion';
import HoverPreview from './HoverPreview';

// A compact table of every project, filterable by category.
export default function Archive({ projects }) {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))], [projects]);
  const [cat, setCat] = useState('All');
  const [active, setActive] = useState(null);
  const shown = cat === 'All' ? projects : projects.filter((p) => p.category === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
        {categories.map((c) => {
          const n = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300 ${
                cat === c ? 'border-fg bg-fg text-bg' : 'border-line text-soft hover:border-fg hover:text-fg'
              }`}
            >
              {c} <span className="ml-1 font-mono text-[11px] opacity-60">{n}</span>
            </button>
          );
        })}
      </div>

      <table className="mt-8 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th className="label py-3 pr-4 font-normal">Year</th>
            <th className="label py-3 pr-4 font-normal">Project</th>
            <th className="label hidden py-3 pr-4 font-normal md:table-cell">Context</th>
            <th className="label hidden py-3 pr-4 font-normal lg:table-cell">Built with</th>
            <th className="label py-3 text-right font-normal">Links</th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p) => (
              <motion.tr
                key={p.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="group border-b border-line align-baseline"
                onMouseEnter={() => setActive(p.slug)}
                onMouseLeave={() => setActive(null)}
              >
                <td className="py-4 pr-4 font-mono text-xs text-muted">{p.year}</td>
                <td className="py-4 pr-4">
                  {p.hasBody ? (
                    <Link href={`/work/${p.slug}`} className="font-medium transition-colors group-hover:text-accent">
                      {p.title}
                    </Link>
                  ) : (
                    <span className="font-medium">{p.title}</span>
                  )}
                  <span className="mt-1 block max-w-md text-sm text-muted">{p.summary}</span>
                </td>
                <td className="hidden py-4 pr-4 text-sm text-soft md:table-cell">{p.context || p.category}</td>
                <td className="hidden py-4 pr-4 font-mono text-xs text-muted lg:table-cell">{(p.tech || []).slice(0, 4).join(' · ')}</td>
                <td className="whitespace-nowrap py-4 text-right text-sm">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-u ml-3 text-soft hover:text-fg" aria-label={`${p.title} live site`}>
                      Live ↗
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-u ml-3 text-soft hover:text-fg" aria-label={`${p.title} source code`}>
                      Code ↗
                    </a>
                  )}
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
      <HoverPreview project={shown.find((p) => p.slug === active)} label={null} />
    </div>
  );
}
