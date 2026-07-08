import React, { useState } from 'react';
import {
  ExternalLink, Github, ArrowUpRight, Star,
  UtensilsCrossed, Trophy, BookOpen, ShoppingCart,
  Bot, Database, Map, X, Check, Copy, Terminal, Package, Layers, Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';

const projects = [
  {
    title: 'TicketAnalyzer AI — Team Binary DIU',
    featured: true,
    image: '/projects/ticket-analyzer.svg',
    description: 'AI-powered support ticket triage and analytics engine with automated priority classification, sentiment analysis, and intelligent resolution recommendations.',
    details: [
      'Automated Priority Scoring Engine: Classifies incoming customer tickets into Urgent, High, Medium, or Low severity in real-time using Google GenAI.',
      'Real-Time Sentiment Analysis: Continuously measures customer frustration scores and surfaces critical escalations to engineering leads.',
      'Intelligent Resolution Engine: Analyzes root causes from historical knowledge graphs and provides 1-click automated remediation scripts.',
      'Full-Stack Dashboard: Built on high-concurrency FastAPI async endpoints and a responsive glassmorphic React + Tailwind CSS frontend.',
    ],
    tech: ['Python', 'FastAPI', 'Google GenAI', 'React', 'Tailwind CSS'],
    github: 'https://github.com/devXsadik/TeamBinaryDIU-TicketAnalyzer',
    live: 'https://team-binary-diu-ticket-analyzer.vercel.app',
    icon: Bot,
    gradient: 'from-indigo-500/20 via-purple-500/10 to-pink-500/20',
    highlights: ['AI ticket triage', 'Automated sentiment analysis', 'Priority scoring engine'],
  },
  {
    title: 'CricketHub-BD',
    featured: true,
    image: '/projects/crickethub.svg',
    description: 'Cricket information & community platform with real-time chat, match analytics, an admin dashboard, and JWT-secured APIs.',
    details: [
      'Real-Time Socket.io Live Stadium Chat: Enables thousands of concurrent cricket fans to discuss live ball-by-ball action in sub-second latency chat rooms.',
      'Predictive Match Analytics & Win Probability: Calculates real-time win probabilities and required run rates (RRR/CRR) using statistical modeling.',
      'Comprehensive Admin Dashboard: Allows tournament moderators to update live scorecards, manage user permissions, and moderate chat discussions.',
      'Production-Grade Security: Secured via stateless JWT access/refresh tokens, bcrypt password hashing, and role-based API access controls.',
    ],
    tech: ['React 19', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    github: 'https://github.com/devXsadik/crickethub-bd',
    live: 'https://crickethub-bd.vercel.app',
    icon: Trophy,
    gradient: 'from-amber-500/20 via-orange-500/10 to-red-500/20',
    highlights: ['Real-time chat via Socket.io', 'JWT-secured REST APIs', 'Admin dashboard'],
  },
  {
    title: 'Dataset File Converter',
    featured: false,
    image: '/projects/dataset-converter.svg',
    description: 'High-performance data utility tool for machine learning and data engineering workflows. Seamlessly converts between CSV, JSON, Excel, and SQL schemas with batch processing.',
    details: [
      'High-Throughput Streaming Engine: Processes multi-gigabyte datasets with zero memory bloat using chunked Pandas and Node.js streams.',
      'Universal Schema Translation: Seamlessly maps unstructured JSON lines, Excel spreadsheets, and raw CSV files into production-ready Parquet and SQL schemas.',
      'Automated Data Sanitization: Automatically detects missing values, normalizes date strings, and infers optimal data types for machine learning pipelines.',
      'Batch Processing API: Features REST endpoints and batch execution runners to integrate directly into CI/CD data preparation pipelines.',
    ],
    tech: ['Python', 'Pandas', 'Node.js', 'REST API', 'Batch Engine'],
    github: 'https://github.com/devXsadik/dataset-file-convertor',
    live: 'https://dataforge-binary.vercel.app',
    icon: Database,
    gradient: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/20',
    highlights: ['Multi-format data conversion', 'Batch processing', 'ML-ready schema formatting'],
  },
  {
    title: 'Interactive BD-Map — React Package',
    featured: false,
    image: '/projects/bd-map.svg',
    npmCommand: 'npm i bd-map-explorer',
    description: 'Official NPM package (bd-map-explorer) & interactive geographical mapping tool of Bangladesh featuring division boundaries, 64-district exploration, tourist spots, and regional indicators.',
    details: [
      'Official NPM Package (bd-map-explorer): Published open-source package providing out-of-the-box React components (<BdMapExplorer />) with zero external GIS dependencies.',
      'Full 64-District & 8-Division GeoJSON SVG Coordinates: Highly optimized, lightweight vector map rendering smoothly on all mobile and desktop browsers without API keys.',
      'Interactive Event Callbacks & Tooltips: Supports custom onClick, onHover, and onDistrictSelect event listeners to trigger regional data modals and stats tables.',
      'Built-In Tourist Spotlight & Regional Indicators: Preloaded with geographical coordinates and metadata for Bangladesh tourist landmarks (Cox\'s Bazar, Sundarbans, Sylhet tea gardens).',
    ],
    tech: ['React Package', 'NPM Registry', 'JavaScript', 'GeoJSON / SVG', 'Tailwind CSS'],
    github: 'https://github.com/devXsadik/Bd-map',
    live: 'https://www.npmjs.com/package/bd-map-explorer',
    icon: Map,
    gradient: 'from-emerald-500/20 via-green-500/10 to-teal-500/20',
    highlights: ['Published NPM package', '64-district interactive SVG', 'Zero external GIS dependencies'],
  },
  {
    title: 'Boi Poka — Book Vibe',
    featured: false,
    image: '/projects/boipoka.svg',
    description: 'Online book discovery & community platform with advanced search, favourites, reviews, and a modern responsive UI.',
    details: [
      'Dynamic Book Discovery & Search: Instant real-time filtering across genres, authors, ratings, and publication dates with zero lag.',
      'User Reviews & Community Rating System: Allows readers to publish detailed book reviews, rate favorites out of 5 stars, and join community discussions.',
      'Personalized Wishlist & Favorites Library: Persistent cloud-synced storage letting users bookmark must-read titles across devices.',
      'Modern Glassmorphic UI: Built with responsive Tailwind CSS and DaisyUI components for seamless reading across phones, tablets, and desktops.',
    ],
    tech: ['React 18', 'Firebase', 'Tailwind', 'DaisyUI'],
    github: 'https://github.com/devXsadik/boipokabd2026',
    live: 'https://boipokabd2026.vercel.app',
    icon: BookOpen,
    gradient: 'from-violet-500/20 via-purple-500/10 to-fuchsia-500/20',
    highlights: ['Advanced search & filtering', 'Reviews & ratings system'],
  },
];

const ProjectModal = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);
  if (!project) return null;
  const Icon = project.icon;

  const handleCopy = (e) => {
    e.stopPropagation();
    if (project.npmCommand) {
      navigator.clipboard.writeText(project.npmCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn" onClick={onClose}>
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-900 border border-zinc-700/80 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center justify-center transition-all shadow-lg"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className={`relative h-56 sm:h-72 w-full bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden shrink-0`}>
          {project.image && (
            <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-90 z-0" />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_rgba(9,9,11,0.85)_100%)] z-10" />
          <div className="relative z-20 flex items-center gap-3 bg-zinc-900/90 border border-zinc-700/60 px-5 py-2.5 rounded-2xl backdrop-blur-md shadow-xl">
            <Icon className="text-emerald-400 shrink-0" size={24} />
            <span className="font-display font-bold text-base sm:text-lg text-white">{project.title}</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-100 flex items-center gap-2">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base mt-2 leading-relaxed">{project.description}</p>
            </div>
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Star size={13} className="fill-emerald-400 text-emerald-400" /> Featured
              </span>
            )}
          </div>

          {project.npmCommand && (
            <div className="p-4 rounded-2xl bg-zinc-950 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-inner">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Terminal size={18} />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block">Install NPM Package</span>
                  <code className="text-sm sm:text-base font-mono text-emerald-300 font-bold break-all">{project.npmCommand}</code>
                </div>
              </div>
              <button
                onClick={handleCopy}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium flex items-center justify-center gap-2 transition-all shrink-0"
              >
                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                {copied ? 'Copied to Clipboard!' : 'Copy Command'}
              </button>
            </div>
          )}

          {project.details && (
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <Sparkles size={14} className="text-emerald-400" /> Key Features &amp; Architecture
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {project.details.map((item, idx) => {
                  const [heading, ...rest] = item.split(':');
                  const desc = rest.join(':');
                  return (
                    <div key={idx} className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex items-start gap-3.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <div className="text-sm text-zinc-300 leading-relaxed">
                        {desc ? (
                          <>
                            <strong className="text-zinc-100 font-semibold">{heading}:</strong>{desc}
                          </>
                        ) : (
                          item
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Layers size={14} className="text-emerald-400" /> Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-xl bg-zinc-800/80 border border-zinc-700 text-xs font-semibold text-zinc-200">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-lg shadow-emerald-500/20 transition-all"
                >
                  {project.npmCommand ? <Package size={17} /> : <ExternalLink size={17} />}
                  {project.npmCommand ? 'View on NPM Registry' : 'Launch Live Demo'}
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-semibold text-sm transition-all"
              >
                <Github size={17} /> Source Code
              </a>
            </div>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 text-sm font-medium transition-colors text-center"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturedCard = ({ project, onSelect }) => {
  const Icon = project.icon;
  return (
    <div
      onClick={() => onSelect(project)}
      className="glow-card group relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col md:flex-row cursor-pointer transition-all duration-300 hover:border-emerald-500/40"
    >
      <div className={`relative w-full md:w-2/5 min-h-[220px] md:min-h-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 z-0"
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(9,9,11,0.6)_100%)] z-10" />
        <div className="relative z-20 flex flex-col items-center gap-4 p-8">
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
      </div>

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

        <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80">
          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <Github size={16} /> Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                {project.npmCommand ? <Package size={16} /> : <ExternalLink size={16} />}
                {project.npmCommand ? 'NPM Package' : 'Live Demo'}
              </a>
            )}
          </div>
          <span className="text-xs font-semibold text-emerald-400 group-hover:underline flex items-center gap-1">
            View Details ➔
          </span>
        </div>
      </div>
    </div>
  );
};

const CompactCard = ({ project, onSelect }) => {
  const Icon = project.icon;
  return (
    <div
      onClick={() => onSelect(project)}
      className="glow-card group relative h-full overflow-hidden rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col cursor-pointer transition-all duration-300 hover:border-emerald-500/40"
    >
      <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 z-0"
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(9,9,11,0.6)_100%)] z-10" />
        <div className="relative z-20 w-12 h-12 rounded-xl bg-zinc-900/80 border border-zinc-700/50 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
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

        <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80">
          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <Github size={16} /> Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                {project.npmCommand ? <Package size={16} /> : <ExternalLink size={16} />}
                {project.npmCommand ? 'NPM Package' : 'Live Demo'}
              </a>
            )}
          </div>
          <span className="text-xs font-semibold text-emerald-400 group-hover:underline flex items-center gap-1">
            Details ➔
          </span>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = projects.filter((p) => p.featured);
  const compact = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-28 relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase block mb-3">
                // Portfolio Showcase & Packages
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-100">
                Featured Work &amp; Packages
              </h2>
            </div>
            <p className="text-zinc-400 text-sm max-w-sm">
              Click on any project card to view comprehensive architectural details, key features, and package installation commands.
            </p>
          </div>
        </Reveal>

        {/* Featured projects */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <FeaturedCard project={p} onSelect={setSelectedProject} />
            </Reveal>
          ))}
        </div>

        {/* Compact projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {compact.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <CompactCard project={p} onSelect={setSelectedProject} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/devXsadik?tab=repositories"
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

      {/* Interactive Project Details Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
