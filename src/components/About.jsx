import React, { useState, useEffect } from 'react';
import {
  Code2, Cloud, Cpu, GraduationCap, MapPin, Briefcase,
  ArrowUpRight, Flame, GitBranch, Users,
  Quote, Layers, Rocket, Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';
import { PERSONAL } from '../data/constants';
import hanjalaPhoto from '../assets/hanjala.png';

const expertise = [
  {
    icon: Code2,
    title: 'Full-Stack',
    desc: 'React, Node.js & MongoDB — UI to API',
    accent: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    strip: 'from-emerald-500/50 to-transparent',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Vercel, Firebase & GitHub Actions CI/CD',
    accent: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    strip: 'from-sky-500/50 to-transparent',
  },
  {
    icon: Cpu,
    title: 'Architecture',
    desc: 'Scalable systems & clean data flow',
    accent: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
    strip: 'from-violet-500/50 to-transparent',
  },
];

const focusAreas = ['Real-Time Apps', 'AI Integration', 'REST APIs', 'Socket.io', 'Firebase', 'GenAI'];

const profileMeta = [
  { key: 'name', value: PERSONAL.name },
  { key: 'role', value: PERSONAL.role },
  { key: 'location', value: PERSONAL.location },
  { key: 'education', value: PERSONAL.university },
  { key: 'status', value: 'open_to_work', highlight: true },
];

const stats = [
  { value: '6+', label: 'Projects', icon: Rocket },
  { value: '3', label: 'Live Apps', icon: Sparkles },
  { value: '36+', label: 'Tech Stack', icon: Layers },
  { value: '4+', label: 'Years Coding', icon: Code2 },
];

const About = () => {
  const [gitStats, setGitStats] = useState({
    repos: 24,
    followers: 12,
    contributionsTotal: 910,
    contributionsYear: 836,
    streak: 14,
    longestStreak: 42,
    languages: [
      { name: 'JavaScript / React', percent: 48, color: 'bg-emerald-400', text: 'text-emerald-400' },
      { name: 'Python & ML', percent: 32, color: 'bg-sky-400', text: 'text-sky-400' },
      { name: 'TypeScript / CSS', percent: 20, color: 'bg-purple-400', text: 'text-purple-400' },
    ],
    isReal: false,
  });

  useEffect(() => {
    Promise.all([
      fetch('https://api.github.com/users/devXsadik').then((r) => r.json()).catch(() => null),
      fetch('https://api.github.com/users/devXsadik/repos?per_page=100').then((r) => r.json()).catch(() => null),
      fetch('https://github-contributions.vercel.app/api/v1/devXsadik').then((r) => r.json()).catch(() => null),
    ])
      .then(([user, repos, contribData]) => {
        let totalAllTime = 910;
        let year2026Total = 836;
        let currentStreak = 14;
        let bestStreak = 42;

        if (contribData?.years && Array.isArray(contribData.contributions)) {
          totalAllTime = contribData.years.reduce((acc, y) => acc + (y.total || 0), 0);
          const y26 = contribData.years.find((y) => y.year === '2026');
          if (y26) year2026Total = y26.total;

          const todayStr = new Date().toISOString().split('T')[0];
          const validDays = contribData.contributions
            .filter((d) => d.date <= todayStr)
            .sort((a, b) => new Date(b.date) - new Date(a.date));

          let streakCount = 0;
          let startIdx = validDays[0]?.count === 0 && validDays[1]?.count > 0 ? 1 : 0;
          for (let i = startIdx; i < validDays.length; i++) {
            if (validDays[i].count > 0) streakCount++;
            else break;
          }
          if (streakCount > 0) currentStreak = streakCount;

          let maxS = 0;
          let tempS = 0;
          const chronoDays = [...contribData.contributions].sort((a, b) => new Date(a.date) - new Date(b.date));
          chronoDays.forEach((d) => {
            if (d.count > 0) { tempS++; maxS = Math.max(maxS, tempS); }
            else tempS = 0;
          });
          bestStreak = Math.max(maxS, currentStreak);
        }

        let formattedLanguages = gitStats.languages;
        if (repos && Array.isArray(repos)) {
          const langMap = {};
          let totalCount = 0;
          repos.forEach((repo) => {
            if (repo.language && !repo.fork) {
              langMap[repo.language] = (langMap[repo.language] || 0) + 1;
              totalCount++;
            }
          });

          const colors = [
            { color: 'bg-emerald-400', text: 'text-emerald-400' },
            { color: 'bg-sky-400', text: 'text-sky-400' },
            { color: 'bg-purple-400', text: 'text-purple-400' },
          ];

          formattedLanguages = Object.entries(langMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([name, count], idx) => ({
              name: name === 'JavaScript' ? 'JavaScript / React' : name === 'Python' ? 'Python & ML' : name,
              percent: totalCount > 0 ? Math.round((count / totalCount) * 100) : 33,
              color: colors[idx]?.color || 'bg-emerald-400',
              text: colors[idx]?.text || 'text-emerald-400',
            }));
        }

        setGitStats({
          repos: user?.public_repos || (Array.isArray(repos) ? repos.length : 24),
          followers: user?.followers || 12,
          contributionsTotal: totalAllTime,
          contributionsYear: year2026Total,
          streak: currentStreak,
          longestStreak: bestStreak,
          languages: formattedLanguages.length > 0 ? formattedLanguages : gitStats.languages,
          isReal: Boolean(user || contribData),
        });
      })
      .catch((err) => console.error('GitHub API sync error:', err));
  }, []);

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,197,94,0.06)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 grid-bg opacity-35" />

      <div className="section-container relative z-10">
        {/* Header */}
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> About Me
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display font-bold text-zinc-100 mb-14 leading-tight whitespace-nowrap text-[clamp(1.35rem,4.2vw,3rem)]">
            Crafting Code, <span className="text-gradient">Building Solutions</span>
          </h2>
        </Reveal>

        {/* Bento row 1 — profile + story */}
        <div className="grid lg:grid-cols-12 gap-5 mb-5">
          {/* Terminal profile card */}
          <Reveal delay={0.08} direction="left" className="lg:col-span-5 min-w-0">
            <div className="h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/60 overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-950/80">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-1 font-mono text-[11px] text-zinc-500">profile.ts</span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex gap-4 mb-5">
                  <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-emerald-500/25 ring-2 ring-emerald-500/10">
                    <img
                      src={hanjalaPhoto}
                      alt={PERSONAL.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="font-mono text-[11px] sm:text-xs leading-relaxed min-w-0">
                    <p className="text-zinc-500 mb-2">{'// developer profile'}</p>
                    {profileMeta.map((row) => (
                      <p key={row.key} className="truncate">
                        <span className="text-violet-400">{row.key}</span>
                        <span className="text-zinc-600">: </span>
                        <span className={row.highlight ? 'text-emerald-400' : 'text-zinc-300'}>
                          &quot;{row.value}&quot;
                        </span>
                        <span className="text-zinc-600">,</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['React', 'Node.js', 'MongoDB', 'TypeScript'].map((t) => (
                    <span key={t} className="chip text-[10px]">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story */}
          <Reveal delay={0.1} direction="right" className="lg:col-span-7 min-w-0">
            <div className="h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 sm:p-8 flex flex-col">
              <div className="flex items-start gap-3 mb-5">
                <Quote className="text-emerald-400/60 shrink-0 mt-1" size={22} />
                <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-medium">
                  I turn complex ideas into production-ready software — where clean engineering
                  meets thoughtful design.
                </p>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                CSE student at {PERSONAL.university} with a passion for full-stack development.
                I&apos;ve shipped apps across sports analytics, community platforms, and AI-powered tools —
                from real-time Socket.io systems to Google GenAI integrations.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                My stack spans MERN, Next.js, Firebase, and Tailwind CSS. I care about maintainable
                code, fast performance, and experiences users actually enjoy.
              </p>

              <div className="mt-auto grid sm:grid-cols-3 gap-3">
                {[
                  { icon: GraduationCap, label: PERSONAL.degree, sub: 'In progress' },
                  { icon: MapPin, label: PERSONAL.location, sub: PERSONAL.timezone },
                  { icon: Briefcase, label: 'Open to work', sub: 'Freelance & full-time' },
                ].map((f) => (
                  <div key={f.label} className="rounded-xl border border-zinc-800/70 bg-zinc-950/40 px-3 py-3">
                    <f.icon className="text-emerald-400 mb-2" size={15} />
                    <p className="text-xs font-medium text-zinc-200 leading-snug">{f.label}</p>
                    <p className="text-[10px] text-zinc-500 mt-0.5">{f.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats bar */}
        <Reveal delay={0.14}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-zinc-800/70 bg-zinc-900/30 px-5 py-4 flex items-center gap-4 hover:border-emerald-500/20 transition-colors"
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                  <s.icon className="text-emerald-400" size={17} />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold text-emerald-400 leading-none">{s.value}</p>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Expertise + focus */}
        <div className="grid lg:grid-cols-12 gap-5 mb-14">
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
            {expertise.map((item, i) => (
              <Reveal key={item.title} delay={0.16 + i * 0.05} className="min-w-0 h-full">
                <div className="group h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/40 overflow-hidden hover:border-emerald-500/25 transition-colors">
                  <div className={`h-0.5 bg-gradient-to-r ${item.strip}`} />
                  <div className="p-5">
                    <span className={`inline-grid place-items-center w-10 h-10 rounded-xl border mb-4 ${item.bg}`}>
                      <item.icon className={item.accent} size={18} />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-zinc-100 mb-1 group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} direction="right" className="lg:col-span-4 min-w-0 h-full">
            <div className="h-full rounded-2xl border border-dashed border-zinc-800/80 bg-zinc-950/30 p-5 sm:p-6 flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-4">
                Current focus
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {focusAreas.map((area) => (
                  <span key={area} className="chip text-[11px]">{area}</span>
                ))}
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed mt-auto">
                Building real-time, AI-integrated products with production-grade architecture
                and polished user experiences.
              </p>
            </div>
          </Reveal>
        </div>

        {/* GitHub Engineering Footprint */}
        <Reveal delay={0.22}>
          <div className="glow-card rounded-3xl border border-zinc-800/90 bg-zinc-900/40 hover:border-emerald-500/30 transition-all shadow-xl overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-800">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold font-mono shrink-0">
                    🐙
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white flex flex-wrap items-center gap-2">
                      <span>GitHub Engineering Footprint</span>
                      <a
                        href="https://github.com/devXsadik"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-emerald-400 hover:underline inline-flex items-center gap-1"
                      >
                        @devXsadik <ArrowUpRight size={12} />
                      </a>
                    </h3>
                    <p className="text-xs text-zinc-400 flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-white font-bold">{gitStats.contributionsTotal.toLocaleString()}+ Total Contributions</span>
                      <span>({gitStats.contributionsYear.toLocaleString()} in 2026) · Daily commit tracker</span>
                      {gitStats.isReal && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live GitHub Sync
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center flex-wrap gap-3 text-xs font-mono shrink-0">
                  <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-1.5">
                    <GitBranch className="text-zinc-500" size={12} />
                    <span className="text-zinc-400">Repositories: </span>
                    <span className="text-emerald-400 font-bold">{gitStats.repos} Active</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-1.5">
                    <Users className="text-zinc-500" size={12} />
                    <span className="text-zinc-400">Followers: </span>
                    <span className="text-emerald-400 font-bold">{gitStats.followers}</span>
                  </div>
                  <div
                    className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-1.5"
                    title={`Longest Streak: ${gitStats.longestStreak} Days`}
                  >
                    <Flame className="text-zinc-500" size={12} />
                    <span className="text-zinc-400">Current Streak: </span>
                    <span className="text-emerald-400 font-bold">{gitStats.streak} Days 🔥</span>
                    {gitStats.longestStreak > gitStats.streak && (
                      <span className="text-[10px] text-zinc-500 ml-1">(Best: {gitStats.longestStreak}d)</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3 overflow-x-auto pb-2">
                <div className="p-4 rounded-2xl bg-black/60 border border-zinc-800/80 flex flex-col items-center justify-center min-w-[640px]">
                  <img
                    src="https://ghchart.rshah.org/22c55e/devXsadik"
                    alt="devXsadik Live GitHub Contribution Graph"
                    className="w-full h-auto transition-transform hover:scale-[1.01]"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      document.getElementById('github-fallback-grid')?.classList.remove('hidden');
                    }}
                  />
                  <div id="github-fallback-grid" className="hidden w-full overflow-x-auto">
                    <div className="flex gap-1 min-w-[640px]">
                      {Array.from({ length: 48 }).map((_, colIdx) => (
                        <div key={colIdx} className="flex flex-col gap-1">
                          {Array.from({ length: 7 }).map((_, rowIdx) => {
                            const seed = (colIdx * 7 + rowIdx) % 11;
                            const levels = [
                              'bg-zinc-900/80 border border-zinc-800/40',
                              'bg-zinc-900/80 border border-zinc-800/40',
                              'bg-emerald-950 border border-emerald-900/50',
                              'bg-emerald-800 border border-emerald-700/60',
                              'bg-emerald-600 border border-emerald-500/80',
                              'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]',
                            ];
                            const levelIdx = seed === 0 ? 5 : seed < 3 ? 4 : seed < 6 ? 3 : seed < 8 ? 2 : 0;
                            return (
                              <div
                                key={rowIdx}
                                className={`w-3 h-3 rounded-sm transition-transform hover:scale-125 ${levels[levelIdx]}`}
                                title={`Commit Activity — Day ${colIdx * 7 + rowIdx + 1}`}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono px-1">
                  <span>Real-Time Daily Commit History (@devXsadik)</span>
                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <div className="w-2.5 h-2.5 rounded-sm bg-zinc-900" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-emerald-950" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-emerald-800" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-emerald-600" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
                    <span>More</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                {gitStats.languages.map((lang, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-zinc-300 mb-1">
                      <span className="truncate pr-2">{lang.name}</span>
                      <span className={lang.text}>{lang.percent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${lang.color}`}
                        style={{ width: `${lang.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
