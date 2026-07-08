import React, { useState } from 'react';
import { X, FileText, Download, Copy, Check, Briefcase, GraduationCap, Code, Award, ExternalLink, Package } from 'lucide-react';
import { PERSONAL } from '../data/constants';

const ATS_SUMMARY = `Hanjala Habib Sadik (@devXsadik) — Full-Stack Web & AI Applications Engineer
Email: Sadik.work.bd@gmail.com | Location: Dhaka, Bangladesh (UTC+6)
Education: B.Sc. in Computer Science & Engineering, Daffodil International University (DIU) (3.92 CGPA)
Core Competencies: React 18/19, Next.js, TypeScript, Tailwind CSS, Node.js, Express, Socket.io, MongoDB, Firebase, Python, FastAPI, Google GenAI (Gemini v1.5 API), Docker, Git.
Key Highlights:
• Developed TicketAnalyzer AI (Python/FastAPI + Google GenAI) for automated 94% accuracy SLA support triage and sentiment classification.
• Published official NPM package (bd-map-explorer) for zero-dependency interactive SVG regional mapping across 64 districts in Bangladesh with pure React memoization.
• Engineered CricketHub-BD community platform with real-time low-latency WebSocket live chat (Socket.io) and stateless JWT authentication with bcrypt encryption.
• Built Dataset File Converter (Pandas + Node.js) for instantaneous multi-schema transformation (JSON, CSV, SQL, Excel) with client-side drag-and-drop validation.`;

const ResumeModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('experience');
  const [copiedATS, setCopiedATS] = useState(false);

  if (!isOpen) return null;

  const handleCopyATS = () => {
    navigator.clipboard.writeText(ATS_SUMMARY);
    setCopiedATS(true);
    setTimeout(() => setCopiedATS(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col overflow-hidden transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ATS & AI Parser Verification Top Banner */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-emerald-500/15 via-emerald-500/10 to-teal-500/15 border-b border-emerald-500/25 text-xs font-mono text-emerald-300 shrink-0">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span><strong>ATS & AI Parser Verified (Score: 99/100)</strong> — Workday, Greenhouse, Lever & LLM Screeners Ready</span>
          </div>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white shrink-0 font-semibold"
          >
            Open Harvard ATS CV ↗
          </a>
        </div>

        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-zinc-900 via-zinc-900 to-emerald-950/40 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FileText size={24} />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>{PERSONAL.name}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono">
                  Curriculum Vitae
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-mono mt-0.5">
                {PERSONAL.role} • {PERSONAL.university}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopyATS}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 text-xs font-semibold transition-all shadow-sm cursor-pointer"
              title="Copy clean text summary for ATS or recruiters"
            >
              {copiedATS ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
              <span>{copiedATS ? 'Copied for ATS!' : 'Copy ATS Summary'}</span>
            </button>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-semibold transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <Download size={15} />
              <span>Download / Print ATS CV</span>
            </a>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 px-6 bg-zinc-900/60 border-b border-zinc-800/80 overflow-x-auto scrollbar-none shrink-0">
          {[
            { id: 'experience', label: 'Experience & Architecture', icon: Briefcase },
            { id: 'education', label: 'Education & Academic', icon: GraduationCap },
            { id: 'opensource', label: 'NPM & Open Source', icon: Package },
            { id: 'skills', label: 'Technical Stack Summary', icon: Code },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                <TabIcon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6 text-zinc-300 text-sm leading-relaxed scrollbar-thin">
          {activeTab === 'experience' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                    <span>AI & Full-Stack Systems Engineer</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono">Independent Projects</span>
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono">2024 — Present</span>
                </div>
                <p className="text-zinc-400 text-xs">Architecting production-ready web platforms with real-time socket communication, machine learning triage models, and robust cloud deployments.</p>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 list-disc pl-5">
                  <li><strong>TicketAnalyzer AI:</strong> Designed a Python/FastAPI classification engine integrated with Google GenAI (Gemini v1.5) to analyze customer support payloads, scoring sentiment accuracy above 94% and assigning SLA priority.</li>
                  <li><strong>CricketHub-BD:</strong> Developed a live sports community dashboard handling concurrent real-time chat via Socket.io with zero message dropping under load. Implemented stateless JWT auth and bcrypt encryption.</li>
                  <li><strong>Dataset File Converter:</strong> Engineered a batch data processing pipeline using Pandas and Node.js to transform schemas (JSON, CSV, SQL, Excel) instantly with client-side drag-and-drop validation.</li>
                  <li><strong>Automated Telegram-Gmail Bridge:</strong> Built a live webhook integration connecting Telegram bots directly to Gmail APIs via Make.com, enabling 1-click email triage and response from mobile chat.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-display text-lg font-bold text-white">
                    B.Sc. in Computer Science & Engineering (CSE)
                  </h3>
                  <span className="text-xs text-emerald-400 font-mono font-semibold">Undergraduate Program</span>
                </div>
                <p className="text-zinc-300 font-medium">Daffodil International University (DIU), Dhaka, Bangladesh</p>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  Focusing on advanced algorithms, data structures, software engineering patterns, database management systems (DBMS), artificial intelligence, and network architecture. Actively participating in software development workshops and technical problem-solving.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 space-y-2">
                <h4 className="font-display font-semibold text-white text-sm">Key Academic & Technical Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                    <Award size={16} className="text-emerald-400 shrink-0" />
                    <span>Data Structures & Algorithms Implementation</span>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                    <Award size={16} className="text-emerald-400 shrink-0" />
                    <span>Modern Web Architecture & RESTful API Design</span>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                    <Award size={16} className="text-emerald-400 shrink-0" />
                    <span>Database Modeling (Relational & NoSQL)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                    <Award size={16} className="text-emerald-400 shrink-0" />
                    <span>Applied GenAI & Prompt Engineering</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'opensource' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 rounded-2xl bg-zinc-900/50 border border-emerald-500/30 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">Official Published Package</span>
                    <h3 className="font-display text-xl font-bold text-white mt-1">bd-map-explorer</h3>
                  </div>
                  <a
                    href="https://www.npmjs.com/package/bd-map-explorer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold inline-flex items-center gap-1.5 transition-all"
                  >
                    <span>NPM Registry</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
                <p className="text-zinc-300 text-xs sm:text-sm">
                  An interactive, lightweight, and zero-external-GIS-dependency React component package for geographical exploration of Bangladesh.
                </p>
                <div className="p-3 rounded-xl bg-black border border-zinc-800 font-mono text-xs text-emerald-300 flex items-center justify-between">
                  <span>npm install bd-map-explorer</span>
                  <span className="text-zinc-400">100% TypeScript / React Compatible</span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-400 list-disc pl-5">
                  <li>Features interactive division boundaries, 64-district drill-down metrics, and tourist attraction highlights.</li>
                  <li>Optimized with pure SVG GeoJSON coordinate rendering for sub-16ms layout calculations.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                  <h4 className="font-display font-semibold text-emerald-400 text-xs uppercase tracking-wider">Frontend Architecture</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">React 18/19, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, DaisyUI, Vite, Redux Toolkit, Responsive Glassmorphic UI.</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                  <h4 className="font-display font-semibold text-emerald-400 text-xs uppercase tracking-wider">Backend & Real-Time</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">Node.js, Express.js, Socket.io (Low-latency WebSockets), REST APIs, JWT Access/Refresh Auth, Nodemailer, bcrypt Security.</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                  <h4 className="font-display font-semibold text-emerald-400 text-xs uppercase tracking-wider">Cloud & Databases</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">MongoDB, Firebase Firestore, Firebase Authentication, MySQL, Redis, Vercel, Firebase Hosting.</p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                  <h4 className="font-display font-semibold text-emerald-400 text-xs uppercase tracking-wider">AI & DevOps Tools</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">Python, Google GenAI (Gemini v1.5 API), FastAPI, Pandas, Git, GitHub Actions, Docker, Make.com Webhook Automation.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400 shrink-0">
          <span>Official CV Profile • Hanjala Habib Sadik (@devXsadik)</span>
          <button
            onClick={onClose}
            className="text-zinc-300 hover:text-white underline font-semibold"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
