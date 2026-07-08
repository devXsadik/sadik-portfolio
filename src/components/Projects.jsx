import React from 'react';
import {
  ExternalLink, Github, ArrowUpRight, Star,
  UtensilsCrossed, Trophy, BookOpen, ShoppingCart,
} from 'lucide-react';
import Reveal from './Reveal';

const projects = [
  {
    title: 'MessPRO — Meal Management',
    featured: true,
    description: 'Full-stack meal tracking & mess management platform with real-time sync, email notifications, and AI-powered meal suggestions.',
    tech: ['React 19', 'Firebase', 'Tailwind CSS', 'EmailJS', 'Google GenAI'],
    github: 'https://github.com/sadikworkbd5622/meal-management-system',
    live: 'https://meal-management-3a66d.web.app/',
    icon: UtensilsCrossed,
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    highlights: ['AI meal suggestions', 'Real-time Firestore sync', 'Email notifications'],
  },
  {
    title: 'CricketHub-BD',
    featured: true,
    description: 'Cricket information & community platform with real-time chat, match analytics, an admin dashboard, and JWT-secured APIs.',
    tech: ['React 19', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    github: 'https://github.com/sadikworkbd5622/crickethub-bd',
    live: 'https://crickethub-bd.vercel.app',
    icon: Trophy,
    gradient: 'from-amber-500/20 via-orange-500/10 to-red-500/20',
    highlights: ['Real-time chat via Socket.io', 'JWT-secured REST APIs', 'Admin dashboard'],
  },
  {
    title: 'Boi Poka — Book Vibe',
    featured: false,
    description: 'Online book discovery & community platform with advanced search, favourites, reviews, and a modern responsive UI.',
    tech: ['React 18', 'Firebase', 'Tailwind', 'DaisyUI'],
    github: 'https://github.com/sadikworkbd5622/boipokabd2026',
    live: 'https://boipokabd2026.vercel.app',
    icon: BookOpen,
    gradient: 'from-violet-500/20 via-purple-500/10 to-fuchsia-500/20',
    highlights: ['Advanced search & filtering', 'Reviews & ratings system'],
  },
  {
    title: 'E-commerce',
    featured: false,
    description: 'React-based e-commerce frontend featuring product listings, shopping cart, authentication, and order management flows.',
    tech: ['React 18', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/cpcdiu/ecommerce-client',
    live: null,
    icon: ShoppingCart,
    gradient: 'from-sky-500/20 via-blue-500/10 to-indigo-500/20',
    highlights: ['Shopping cart system', 'Auth & order management'],
  },
];

const FeaturedCard = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="glow-card group relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col md:flex-row">
      {/* Visual preview area */}
      <div className={`relative w-full md:w-2/5 min-h-[200px] md:min-h-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(9,9,11,0.6)_100%)]" />
        <div className="relative z-10 flex flex-col items-center gap-4 p-8">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900/80 border border-zinc-700/50 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <Icon className="text-emerald-400" size={28} />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {project.highlights.map((h) => (
              <span key={h} className="text-[10px] font-medium px-2 py-1 rounded-md bg-zinc-900/80 backdrop-blur text-zinc-300 border border-zinc-700/50">
                {h}
              </span>
            ))}
          </div>
        </div>
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />
      </div>

      {/* Content */}
      <div className="flex-1 p-7 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-display text-xl font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
            {project.title}
            <ArrowUpRight size={18} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-400 shrink-0" />
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 shrink-0">
            <Star size={11} className="fill-emerald-400 text-emerald-400" /> Featured
          </span>
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-zinc-800/80">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <Github size={16} /> Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const CompactCard = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="glow-card group relative h-full overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
      {/* Compact visual header */}
      <div className={`relative h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(9,9,11,0.6)_100%)]" />
        <div className="relative z-10 w-12 h-12 rounded-xl bg-zinc-900/80 border border-zinc-700/50 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
          <Icon className="text-emerald-400" size={22} />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-lg font-semibold text-zinc-100 mb-2 group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
          {project.title}
          <ArrowUpRight size={16} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-400 shrink-0" />
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-zinc-800/80">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <Github size={16} /> Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const featured = projects.filter(p => p.featured);
  const other = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,197,94,0.04)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> Projects
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
            Featured <span className="text-gradient">Work</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            Real-world full-stack applications I've built from the ground up — deployed, and actively maintained.
          </p>
        </Reveal>

        {/* Featured projects — full-width cards with visual preview */}
        <div className="space-y-6 mb-8">
          {featured.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <FeaturedCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Other projects — compact grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {other.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.1}>
              <CompactCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/sadikworkbd5622?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github size={18} />
              View All Repositories
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
