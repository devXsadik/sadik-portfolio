'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import LocalTime from './LocalTime';

export default function Footer({ profile, socials }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  // The big wordmark rises into place as the footer scrolls in.
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['60%', '0%']);
  const year = new Date().getFullYear();

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="label">Get in touch</p>
          <a href={`mailto:${profile.email}`} className="serif mt-3 block break-all text-3xl hover:text-accent md:text-4xl">
            {profile.email}
          </a>
        </div>
        <div className="md:col-span-3 md:col-start-7">
          <p className="label">Elsewhere</p>
          <ul className="mt-3 space-y-1.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target={s.url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="link-u text-soft hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="label">Pages</p>
          <ul className="mt-3 space-y-1.5">
            <li><Link href="/work" className="link-u text-soft hover:text-fg">All work</Link></li>
            <li><Link href="/blog" className="link-u text-soft hover:text-fg">Writing</Link></li>
            {profile.resumeUrl && <li><a href={profile.resumeUrl} className="link-u text-soft hover:text-fg">Résumé</a></li>}
            <li><a href="/rss.xml" className="link-u text-soft hover:text-fg">RSS</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1400px] items-center justify-between px-5 font-mono text-xs text-muted md:px-10">
        <span>© {year} {profile.name}</span>
        <LocalTime timezone={profile.timezone} />
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="link-u hover:text-fg"
        >
          Back to top ↑
        </button>
      </div>

      <div className="mt-6 select-none overflow-hidden" aria-hidden>
        <motion.p
          style={{ y }}
          className="serif whitespace-nowrap px-3 text-center leading-[0.8] tracking-[-0.04em] text-fg"
        >
          <span className="text-[21vw]">{profile.shortName}</span>
          <span className="serif-em text-[21vw] text-accent">.</span>
        </motion.p>
      </div>
    </footer>
  );
}
