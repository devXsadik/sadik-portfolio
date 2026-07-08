import React from 'react';
import { Zap, Shield, Palette, Clock, MessageSquare, Rocket } from 'lucide-react';
import Reveal from './Reveal';

const values = [
  {
    icon: Zap,
    title: 'Fast & Performant',
    description: 'I build with performance-first mindset — optimized bundles, lazy loading, and efficient rendering.',
  },
  {
    icon: Shield,
    title: 'Clean & Secure Code',
    description: 'Structured, maintainable code with proper auth, input validation, and security best practices.',
  },
  {
    icon: Palette,
    title: 'Pixel-Perfect Design',
    description: 'Responsive, accessible interfaces that look great on every device and screen size.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Realistic timelines, consistent progress updates, and reliable delivery — every time.',
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication',
    description: 'Transparent, proactive communication. I keep you in the loop at every stage of the build.',
  },
  {
    icon: Rocket,
    title: 'End-to-End Solutions',
    description: 'From database design to deployment — I handle the full stack so you can focus on your vision.',
  },
];

const WhyWorkWithMe = () => {
  return (
    <section id="why-me" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.03)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> Why Work With Me
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
            What I <span className="text-gradient">Bring</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            More than just code — here's why teams and clients choose to work with me.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08}>
              <div className="glow-card group h-full rounded-2xl bg-zinc-900/50 border border-zinc-800 p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/15 group-hover:scale-105 transition-transform duration-300">
                    <item.icon className="text-emerald-400" size={20} />
                  </span>
                  <h3 className="font-display text-base font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithMe;
