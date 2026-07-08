import React, { useState, useEffect } from 'react';
import { Code2, Cloud, Cpu, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import Reveal from './Reveal';
import { PERSONAL } from '../data/constants';

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'Building end-to-end web applications with React, Node.js, and MongoDB — from responsive UIs to robust APIs.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Deploying and scaling applications on Vercel, Netlify, and cloud platforms with CI/CD via GitHub Actions.',
  },
  {
    icon: Cpu,
    title: 'System Architecture',
    description: 'Designing scalable architectures with clean separation of concerns, microservices patterns, and optimal data flow.',
  },
];

const facts = [
  { icon: GraduationCap, label: `CSE @ ${PERSONAL.university}` },
  { icon: MapPin, label: `Based in ${PERSONAL.location}` },
  { icon: Briefcase, label: 'Open to freelance & full-time roles' },
];

const stats = [
  { value: '6+', label: 'Projects Built' },
  { value: '3', label: 'Live Apps' },
  { value: '12+', label: 'Technologies' },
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
      { name: 'JavaScript / React / Next.js', percent: 48, color: 'bg-emerald-400', text: 'text-emerald-400' },
      { name: 'Python & ML (FastAPI/Pandas)', percent: 32, color: 'bg-sky-400', text: 'text-sky-400' },
      { name: 'HTML / CSS / TypeScript', percent: 20, color: 'bg-purple-400', text: 'text-purple-400' },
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

        if (contribData && contribData.years && Array.isArray(contribData.contributions)) {
          totalAllTime = contribData.years.reduce((acc, y) => acc + (y.total || 0), 0);
          const y26 = contribData.years.find((y) => y.year === '2026');
          if (y26) year2026Total = y26.total;

          const todayStr = new Date().toISOString().split('T')[0];
          const validDays = contribData.contributions
            .filter((d) => d.date <= todayStr)
            .sort((a, b) => new Date(b.date) - new Date(a.date));

          let streakCount = 0;
          let startIdx = 0;
          if (validDays.length > 0 && validDays[0].count === 0 && validDays[1]?.count > 0) {
            startIdx = 1;
          }
          for (let i = startIdx; i < validDays.length; i++) {
            if (validDays[i].count > 0) {
              streakCount++;
            } else {
              break;
            }
          }
          if (streakCount > 0) currentStreak = streakCount;

          let maxS = 0;
          let tempS = 0;
          const chronoDays = [...contribData.contributions].sort((a, b) => new Date(a.date) - new Date(b.date));
          for (let i = 0; i < chronoDays.length; i++) {
            if (chronoDays[i].count > 0) {
              tempS++;
              if (tempS > maxS) maxS = tempS;
            } else {
              tempS = 0;
            }
          }
          if (maxS > currentStreak) bestStreak = maxS;
          else bestStreak = currentStreak;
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

          const sortedLangs = Object.entries(langMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3);

          const colors = [
            { color: 'bg-emerald-400', text: 'text-emerald-400' },
            { color: 'bg-sky-400', text: 'text-sky-400' },
            { color: 'bg-purple-400', text: 'text-purple-400' },
          ];

          formattedLanguages = sortedLangs.map(([name, count], idx) => {
            const percent = totalCount > 0 ? Math.round((count / totalCount) * 100) : 33;
            return {
              name: name === 'JavaScript' ? 'JavaScript / React / Next.js' : name === 'Python' ? 'Python & ML (FastAPI/Pandas)' : name,
              percent,
              color: colors[idx]?.color || 'bg-emerald-400',
              text: colors[idx]?.text || 'text-emerald-400',
            };
          });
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
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.03)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <Reveal>
              <p className="section-label">
                <span className="h-px w-6 bg-emerald-400" /> About Me
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-6 leading-tight">
                Crafting Code, <span className="text-gradient">Building Solutions</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                I'm a Computer Science undergraduate at Daffodil International University with a deep passion
                for web development. I've shipped production apps across e-commerce, sports analytics, and
                community platforms — from real-time systems with Socket.io to AI-powered features with Google GenAI.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                My toolkit spans the MERN stack, Next.js, Firebase, and Tailwind CSS. I believe in writing clean,
                maintainable code and creating experiences that users love — where thoughtful design meets
                solid engineering.
              </p>
            </Reveal>

            <div className="space-y-3 mb-8">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={0.2 + i * 0.06} direction="left">
                  <div className="flex items-center gap-3 text-zinc-300">
                    <span className="grid place-items-center w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                      <f.icon className="text-emerald-400" size={17} />
                    </span>
                    <span className="text-sm">{f.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Stats moved from Hero */}
            <Reveal delay={0.3}>
              <div className="flex items-center gap-6 sm:gap-8 pt-6 border-t border-zinc-800/60">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="font-display text-2xl font-bold text-emerald-400 leading-none">{s.value}</p>
                    <p className="mt-1.5 text-[11px] text-zinc-500 whitespace-nowrap">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-5">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1} direction="right">
                <div className="glow-card group rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 flex gap-5">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <item.icon className="text-emerald-400" size={22} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-emerald-500/70">0{i + 1}</span>
                      <h3 className="font-display text-lg font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* GitHub Engineering Footprint Card */}
        <Reveal delay={0.2}>
          <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/90 hover:border-emerald-500/30 transition-all shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold font-mono">
                  🐙
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <span>GitHub Engineering Footprint</span>
                    <a
                      href="https://github.com/devXsadik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-emerald-400 hover:underline"
                    >
                      @devXsadik ↗
                    </a>
                  </h3>
                  <p className="text-xs text-zinc-400 flex flex-wrap items-center gap-2">
                    <span className="text-white font-bold">{gitStats.contributionsTotal.toLocaleString()}+ Total Contributions</span>
                    <span>({gitStats.contributionsYear.toLocaleString()} in 2026) • Daily commit tracker</span>
                    {gitStats.isReal && (
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live GitHub Sync
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-3 text-xs font-mono">
                <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-1.5">
                  <span className="text-zinc-400">Repositories: </span>
                  <span className="text-emerald-400 font-bold">{gitStats.repos} Active</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800">
                  <span className="text-zinc-400">Followers: </span>
                  <span className="text-emerald-400 font-bold">{gitStats.followers}</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-1.5" title={`Longest Streak: ${gitStats.longestStreak} Days`}>
                  <span className="text-zinc-400">Current Streak: </span>
                  <span className="text-emerald-400 font-bold">{gitStats.streak} Days 🔥</span>
                  {gitStats.longestStreak > gitStats.streak && (
                    <span className="text-[10px] text-zinc-500 ml-1">(Best: {gitStats.longestStreak}d)</span>
                  )}
                </div>
              </div>
            </div>

            {/* Real Live GitHub Contribution Heatmap + Fallback Grid */}
            <div className="space-y-3 overflow-x-auto pb-2 scrollbar-thin">
              <div className="p-4 rounded-2xl bg-black/60 border border-zinc-800/80 flex flex-col items-center justify-center min-w-[640px]">
                <img
                  src="https://ghchart.rshah.org/22c55e/devXsadik"
                  alt="devXsadik Live GitHub Contribution Graph"
                  className="w-full h-auto transition-transform hover:scale-[1.01]"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = document.getElementById('github-fallback-grid');
                    if (fallback) fallback.classList.remove('hidden');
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

            {/* Dynamic Live Language Breakdown */}
            <div className="mt-6 pt-4 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              {gitStats.languages.map((lang, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-zinc-300 mb-1">
                    <span>{lang.name}</span>
                    <span className={lang.text}>{lang.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-1000 ${lang.color}`} style={{ width: `${lang.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
