'use client';
import { useRef } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import Magnetic from './Magnetic';
import { EASE, FadeUp, RiseText } from './motion';
import { splitEmphasis } from '@/lib/markdown';

// A sheet of paper set from the site's own data that tilts with the cursor.
// The real document is the PDF behind the buttons.
export default function CvPreview({ section, profile, experience, skills, credentials, projects }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const show = useInView(ref, { once: true, amount: 0.2 }) || reduce;
  const rx = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 });
  if (!profile.resumeUrl) return null;

  const tilt = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const b = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 14);
    rx.set(-((e.clientY - b.top) / b.height - 0.5) * 10);
  };
  const flat = () => { rx.set(0); ry.set(0); };
  const line = (i) => ({
    initial: reduce ? false : { opacity: 0, x: -14 },
    animate: show ? { opacity: 1, x: 0 } : undefined,
    transition: { duration: 0.5, ease: EASE, delay: 0.35 + i * 0.09 },
  });
  const blocks = [
    ['Experience', experience.filter((x) => x.job).map((x) => [x.title, `${x.org}, ${x.period}`])],
    ['Projects', projects.map((p) => [p.title, (p.tech || []).slice(0, 4).join(', ')])],
    ['Training and leadership', credentials.map((c) => [c.title, c.org])],
  ].filter(([, rows]) => rows.length);
  let n = 0;

  return (
    <section id="cv" className="relative overflow-hidden border-y border-line bg-raised">
      <span aria-hidden className="dots absolute inset-0 text-accent opacity-15" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1]">
            <RiseText parts={splitEmphasis(section.heading)} />
          </h2>
          <FadeUp className="mt-6 max-w-md leading-relaxed text-soft md:text-lg">
            {section.text}
          </FadeUp>
          <FadeUp delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-lg bg-accent px-6 font-medium text-accent-ink transition-opacity hover:opacity-85">Open the PDF</a>
            </Magnetic>
            <a href={profile.resumeUrl} download className="inline-flex h-12 items-center rounded-lg border border-line bg-bg px-6 font-medium transition-colors hover:border-fg">Download</a>
          </FadeUp>
        </div>

        <div ref={ref} className="[perspective:1400px] lg:col-span-7" onPointerMove={tilt} onPointerLeave={flat}>
          <motion.div
            aria-hidden
            className="relative mx-auto max-w-[34rem]"
            style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
            initial={reduce ? false : { opacity: 0, y: 80 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE }}
          >
            <motion.span
              className="absolute inset-0 rounded-xl border border-line bg-bg"
              initial={reduce ? false : { rotate: 0 }}
              animate={show ? { rotate: 4 } : undefined}
              transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            />
            <div className="relative overflow-hidden rounded-xl border border-line bg-bg p-6 shadow-[0_40px_90px_-40px_rgb(0_0_0/0.6)] md:p-10">
              <div className="border-b-2 border-accent pb-4">
                <p className="display text-2xl md:text-3xl">{profile.name}</p>
                <p className="mt-1 text-sm text-muted">{profile.role}, {profile.location}</p>
              </div>
              {blocks.map(([title, rows]) => (
                <div key={title} className="mt-5">
                  <motion.p className="text-sm font-semibold text-accent" {...line(n++)}>{title}</motion.p>
                  {rows.map(([a, b]) => (
                    <motion.p key={a} className="mt-1.5 grid grid-cols-1 gap-x-4 text-sm sm:grid-cols-[auto_minmax(0,1fr)]" {...line(n++)}>
                      <span className="font-medium">{a}</span>
                      <span className="truncate text-muted sm:text-right">{b}</span>
                    </motion.p>
                  ))}
                </div>
              ))}
              <motion.div className="mt-5" {...line(n++)}>
                <p className="text-sm font-semibold text-accent">Skills</p>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{skills.slice(0, 2).flatMap((g) => g.items).join(', ')}</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
