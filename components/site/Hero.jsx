'use client';
import { motion, useReducedMotion } from 'motion/react';
import CodeWall from './CodeWall';
import { RiseText, EASE } from './motion';
import { splitEmphasis } from '@/lib/markdown';
import { isExternal, liveLinks } from '@/lib/site-defaults';

const newTab = (href) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export default function Hero({ hero, profile, current, layout }) {
  const reduce = useReducedMotion();
  const [primary] = liveLinks([{ label: hero.primaryLabel, href: hero.primaryUrl }], layout);
  const [secondary] = liveLinks([{ label: hero.secondaryLabel, href: hero.secondaryUrl }], layout);
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });
  const facts = [
    [profile.name, profile.role],
    current && ['Currently', [current.title, current.org].filter(Boolean).join(', ')],
    ['Based in', profile.location],
    profile.available && ['Available', profile.availability],
  ].filter((f) => f && f[0] && f[1]);

  return (
    <section id="top" className="flex min-h-[100svh] flex-col">
      <div className="relative h-[42svh] min-h-[300px] w-full md:h-[50svh]">
        <CodeWall words={hero.words?.length ? hero.words : [profile.shortName.toUpperCase()]} />
      </div>
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between gap-10 px-5 pb-8 pt-8 md:px-10">
        <div className="grid gap-x-10 gap-y-7 lg:grid-cols-12">
          <h1 className="display text-balance text-[clamp(2.1rem,4vw,3.9rem)] leading-[1.06] lg:col-span-7">
            <RiseText
              parts={splitEmphasis(hero.headline).map((p) => ({ text: p.text }))}
              immediate
              delay={0.1}
              stagger={0.03}
            />
          </h1>
          <div className="lg:col-span-5 lg:pt-2 xl:col-span-4 xl:col-start-9">
            <motion.p className="max-w-xl leading-relaxed text-soft" {...rise(0.4)}>{hero.intro}</motion.p>
            <motion.div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3" {...rise(0.55)}>
              {primary && (
                <a href={primary.href} {...newTab(primary.href)} className="inline-flex h-12 items-center rounded-md bg-accent px-6 font-medium text-accent-ink transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]">
                  {primary.label}
                </a>
              )}
              {secondary && (
                <a href={secondary.href} {...newTab(secondary.href)} className="inline-flex min-h-11 items-center font-medium underline decoration-muted/50 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                  {secondary.label}
                </a>
              )}
            </motion.div>
          </div>
        </div>

        <motion.dl className="grid gap-x-8 gap-y-5 border-t border-line pt-5 text-sm sm:grid-cols-2 lg:grid-cols-4" {...rise(0.7)}>
          {facts.map(([label, value], i) => (
            <div key={label}>
              <dt className={i === 0 ? 'font-medium' : 'text-muted'}>{label}</dt>
              <dd className={`mt-0.5 ${i === 0 ? 'text-muted' : ''}`}>{value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
