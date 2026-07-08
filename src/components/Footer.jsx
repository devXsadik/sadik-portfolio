import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { NAV_LINKS, SOCIALS, PERSONAL } from '../data/constants';

const Footer = () => {
  return (
    <footer className="relative border-t border-zinc-900 pt-16 pb-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <a href="#hero" className="font-display text-2xl font-bold tracking-tight cursor-pointer">
              <span className="text-emerald-400">&lt;</span>
              <span className="text-zinc-100">{PERSONAL.shortName}</span>
              <span className="text-emerald-400">/&gt;</span>
            </a>
            <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
              Full-stack web developer crafting fast, scalable, and beautiful digital experiences.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid place-items-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all duration-200 cursor-pointer"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.12em] uppercase text-zinc-300 mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm flex items-center gap-1.5">
            Built with <Heart size={13} className="text-emerald-400 fill-emerald-400" /> by {PERSONAL.name}
            <span className="text-zinc-700">·</span> © {new Date().getFullYear()}
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            Back to top
            <span className="grid place-items-center w-8 h-8 rounded-lg border border-zinc-800 hover:border-emerald-500/40 transition-colors">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
