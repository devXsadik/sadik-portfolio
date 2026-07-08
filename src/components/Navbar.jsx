import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Terminal as TerminalIcon, Command, FileText, Search } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { NAV_LINKS } from '../data/constants';
import { useTheme } from '../hooks/useTheme';

const Navbar = ({ onOpenTerminal, onOpenResume, onOpenCommand }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const { theme, toggle: toggleTheme, isDark } = useTheme();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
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
      {/* Top progress indicator bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300"
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-zinc-950/85 backdrop-blur-2xl border-b border-zinc-800/80 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] py-3.5'
            : 'bg-gradient-to-b from-zinc-950/90 via-zinc-950/40 to-transparent pt-5 pb-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Brand Logo & Minimal Status Dot */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="font-display text-xl font-bold tracking-tight cursor-pointer group flex items-center gap-1">
              <span className="text-emerald-400 font-mono transition-transform group-hover:-translate-x-0.5">&lt;</span>
              <span className="text-zinc-100 group-hover:text-white transition-colors">Sadik</span>
              <span className="text-emerald-400 font-mono transition-transform group-hover:translate-x-0.5">/&gt;</span>
            </a>
            
            {/* Minimalist Live Availability Pill */}
            <div
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 transition-all hover:border-emerald-500/40 select-none"
              title="Available for freelance & full-time roles · UTC+6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono font-medium text-emerald-400/90 tracking-tight">Available</span>
            </div>
          </div>

          {/* Centered Floating Navigation Pills */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-xl p-1.5 shadow-lg shadow-black/40">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active === link.id
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Right Hand Toolstrip & Action CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Vercel/Linear Style Command & Search Button */}
            <button
              onClick={onOpenCommand}
              title="Search & Command Palette (⌘K)"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-all group shadow-sm cursor-pointer"
            >
              <Search size={13} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
              <span className="text-zinc-300 font-sans font-medium">Search...</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono group-hover:border-zinc-700">⌘K</kbd>
            </button>

            {/* Terminal (>_) Button */}
            <button
              onClick={onOpenTerminal}
              title="Interactive Terminal (>_)"
              className="w-9 h-9 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-emerald-500/40 text-emerald-400 flex items-center justify-center transition-all shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
            >
              <TerminalIcon size={16} />
            </button>

            {/* Interactive Resume Trigger */}
            <button
              onClick={onOpenResume}
              title="View Executive Resume"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-medium transition-all shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FileText size={14} className="text-emerald-400" />
              <span>Resume</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="w-9 h-9 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center transition-all shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Hire Me Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-zinc-950 font-bold text-xs transition-all shadow-[0_0_20px_-5px_rgba(16,185,129,0.6)] hover:shadow-[0_0_25px_-3px_rgba(16,185,129,0.8)] hover:scale-105 active:scale-95 cursor-pointer ml-1"
            >
              <span>Hire Me</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenCommand}
              className="p-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-emerald-400 text-xs font-mono"
              title="Command Palette (⌘K)"
            >
              ⌘K
            </button>
            <button
              onClick={onOpenTerminal}
              className="p-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-emerald-400"
              title="Terminal"
            >
              <TerminalIcon size={18} />
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-emerald-400 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden border-t border-zinc-800/80 bg-zinc-950/98 backdrop-blur-2xl overflow-hidden mt-3 shadow-2xl"
            >
              <div className="px-6 py-4 flex flex-col gap-1.5">
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/80 mb-2 font-mono text-xs">
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Hire · UTC+6
                  </span>
                  <button onClick={() => { setOpen(false); onOpenCommand?.(); }} className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded text-zinc-300 font-mono">⌘K Search</button>
                </div>
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-medium px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer ${
                      active === link.id
                        ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-zinc-800/80">
                  <button
                    onClick={() => { setOpen(false); onOpenResume?.(); }}
                    className="text-xs font-medium px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText size={15} className="text-emerald-400" />
                    <span>Resume</span>
                  </button>
                  <button
                    onClick={toggleTheme}
                    className="text-xs font-medium px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isDark ? <Sun size={15} /> : <Moon size={15} />}
                    <span>{isDark ? 'Light' : 'Dark'}</span>
                  </button>
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 text-sm font-bold px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-zinc-950 text-center cursor-pointer shadow-lg shadow-emerald-500/20"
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
