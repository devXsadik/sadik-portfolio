import React from 'react';
import {
  Heart, ArrowUp, Mail, MapPin, Clock, ArrowUpRight, Sparkles,
} from 'lucide-react';
import { NAV_LINKS, SOCIALS, PERSONAL } from '../data/constants';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-zinc-800/60">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.04)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* CTA strip */}
        <div className="py-10 sm:py-12 border-b border-zinc-800/50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-zinc-800/70 bg-zinc-900/40 px-6 py-6 sm:px-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-2">
                Let&apos;s collaborate
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-100 leading-snug">
                Have a project in mind?{' '}
                <span className="text-gradient">Let&apos;s talk.</span>
              </h3>
            </div>
            <a
              href="#contact"
              className="btn-primary shrink-0 self-start sm:self-center"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 min-w-0">
            <a
              href="#hero"
              className="inline-flex items-center gap-1 font-display text-2xl font-bold tracking-tight cursor-pointer group"
            >
              <span className="text-emerald-400 font-mono transition-transform group-hover:-translate-x-0.5">&lt;</span>
              <span className="text-zinc-100 group-hover:text-white transition-colors">{PERSONAL.shortName}</span>
              <span className="text-emerald-400 font-mono transition-transform group-hover:translate-x-0.5">/&gt;</span>
            </a>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-xs">
              {PERSONAL.role} building fast, scalable, and polished web experiences.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-300">Open to opportunities</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 min-w-0">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5">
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

          {/* Contact info */}
          <div className="lg:col-span-3 min-w-0">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="group flex items-start gap-3 text-sm text-zinc-400 hover:text-emerald-400 transition-colors"
                >
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                    <Mail className="text-emerald-400" size={14} />
                  </span>
                  <span className="min-w-0 pt-1 break-all">{PERSONAL.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-zinc-400">
                <span className="grid place-items-center w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/15 shrink-0">
                  <MapPin className="text-sky-400" size={14} />
                </span>
                <span className="pt-1">{PERSONAL.location}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-zinc-400">
                <span className="grid place-items-center w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/15 shrink-0">
                  <Clock className="text-violet-400" size={14} />
                </span>
                <span className="pt-1">{PERSONAL.timezone} · Dhaka</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-3 min-w-0">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5">
              {SOCIALS.map(({ Icon, href, label, handle }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-800/70 bg-zinc-900/30 px-3 py-2.5 hover:border-emerald-500/25 hover:bg-emerald-500/[0.03] transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon size={16} className="text-zinc-400 group-hover:text-emerald-400 transition-colors shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100 transition-colors">
                          {label}
                        </p>
                        <p className="text-[11px] text-zinc-500 truncate">{handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={13}
                      className="text-zinc-600 group-hover:text-emerald-400 transition-colors shrink-0"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p className="text-zinc-500 text-sm flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles size={13} className="text-emerald-400" />
              Built with <Heart size={13} className="text-emerald-400 fill-emerald-400" /> by {PERSONAL.shortName}
            </p>
            <span className="hidden sm:inline text-zinc-700">·</span>
            <p className="text-zinc-600 text-xs font-mono">
              © {year} {PERSONAL.name}. All rights reserved.
            </p>
          </div>

          <a
            href="#hero"
            className="group inline-flex items-center gap-2.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <span className="grid place-items-center w-9 h-9 rounded-xl border border-zinc-800/80 bg-zinc-900/40 group-hover:border-emerald-500/35 group-hover:bg-emerald-500/[0.05] transition-all">
              <ArrowUp size={15} className="group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
