import React from 'react';
import { Quote, Star } from 'lucide-react';
import Reveal from './Reveal';

// SAMPLE testimonials — replace with real client/colleague quotes when available.
const testimonials = [
  {
    quote:
      'Hanjala delivered our platform ahead of schedule with clean, well-structured code. The real-time features worked flawlessly and communication was excellent throughout.',
    name: 'Project Collaborator',
    role: 'CricketHub-BD',
    initials: 'CH',
  },
  {
    quote:
      'Great eye for detail and UX. He took a rough idea and turned it into a polished, production-ready app with thoughtful AI features that genuinely added value.',
    name: 'Product Owner',
    role: 'MessPRO',
    initials: 'MP',
  },
  {
    quote:
      'Reliable, fast, and easy to work with. Hanjala handled the full stack — from database design to deployment — and the result exceeded our expectations.',
    name: 'Team Lead',
    role: 'Web Platform',
    initials: 'WP',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.03)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> Testimonials
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
            What People <span className="text-gradient">Say</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            Feedback from the people I've collaborated with on projects.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.role} delay={i * 0.1}>
              <figure className="glow-card relative h-full rounded-2xl bg-zinc-900/50 border border-zinc-800 p-7 flex flex-col">
                <Quote className="text-emerald-500/30 mb-4" size={32} />
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} className="fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
                <blockquote className="text-zinc-300 text-sm leading-relaxed flex-1">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-zinc-800/80">
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-emerald-500/10 border border-emerald-500/20 font-display font-semibold text-emerald-400 text-sm">
                    {t.initials}
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-zinc-100">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
