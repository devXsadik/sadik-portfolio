'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import ThemeToggle from './ThemeToggle';
import LocalTime from './LocalTime';
import { EASE } from './motion';

const LINKS = [
  { href: '/#work', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/blog', label: 'Writing' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header({ name, shortName, timezone, available }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Slides away while reading down, comes back as soon as you scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 160 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled && !open ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
          <Link href="/" className="group flex items-baseline gap-2" aria-label={`${name}, home`}>
            <span className="serif text-2xl leading-none">{shortName}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:scale-150" aria-hidden />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="link-u text-sm text-soft hover:text-fg">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 font-mono text-xs lg:flex">
              {available && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
              <LocalTime timezone={timezone} />
            </div>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            >
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-500 ease-out-expo ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-500 ease-out-expo ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-5 pb-10 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <div key={l.href} className="overflow-hidden border-b border-line">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                      <span className="serif text-5xl">{l.label}</span>
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <LocalTime timezone={timezone} />
              {available && <span>Available for work</span>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
