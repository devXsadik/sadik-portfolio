import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { NAV_LINKS } from '../data/constants';
import { useTheme } from '../hooks/useTheme';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const { theme, toggle: toggleTheme, isDark } = useTheme();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-300"
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/60'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#hero" className="font-display text-xl font-bold tracking-tight cursor-pointer">
            <span className="text-emerald-400">&lt;</span>
            <span className="text-zinc-100">Sadik</span>
            <span className="text-emerald-400">/&gt;</span>
          </a>

          <div className="hidden lg:flex items-center gap-1 rounded-full border border-zinc-800/70 bg-zinc-900/40 backdrop-blur px-1.5 py-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium px-4 py-1.5 rounded-full transition-colors duration-200 cursor-pointer ${
                  active === link.id ? 'text-emerald-300' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-emerald-500/10 border border-emerald-500/25"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Resume
            </a>
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="grid place-items-center w-9 h-9 rounded-full border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all duration-200 cursor-pointer"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="#contact"
              className="inline-flex text-sm font-semibold px-5 py-2 rounded-full bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-all duration-200 cursor-pointer shadow-[0_8px_24px_-8px_rgba(34,197,94,0.6)]"
            >
              Hire Me
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-zinc-300 hover:text-emerald-400 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-medium px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                      active === link.id
                        ? 'text-emerald-300 bg-emerald-500/10'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-2 text-sm font-medium px-3 py-2.5 rounded-lg border border-zinc-800 text-zinc-300 text-center cursor-pointer"
                >
                  Resume
                </a>
                <button
                  onClick={toggleTheme}
                  className="text-sm font-medium px-3 py-2.5 rounded-lg border border-zinc-800 text-zinc-300 text-center cursor-pointer flex items-center justify-center gap-2"
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold px-3 py-2.5 rounded-lg bg-emerald-500 text-zinc-950 text-center cursor-pointer"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
