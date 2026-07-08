import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Play, CornerDownLeft, Sparkles, Check, Copy } from 'lucide-react';

const HELP_COMMANDS = [
  { cmd: 'help', desc: 'Display all available terminal commands' },
  { cmd: 'whoami', desc: 'Display brief developer identity & bio' },
  { cmd: 'skills', desc: 'List core technical competencies & tech stack' },
  { cmd: 'projects', desc: 'Showcase featured AI & full-stack applications' },
  { cmd: 'run ticket-analyzer.py', desc: 'Simulate live AI triage scoring model execution' },
  { cmd: 'resume', desc: 'Display executive career summary & qualification highlights' },
  { cmd: 'github', desc: 'Output official GitHub repository links (@devXsadik)' },
  { cmd: 'contact', desc: 'Display direct email & social handles' },
  { cmd: 'clear', desc: 'Clear the terminal console screen' },
];

const TerminalModal = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: '⚡ Antigravity OS v2.6 [Darwin Kernel Version 24.1.0] — Interactive Terminal',
    },
    {
      type: 'system',
      text: 'User: Hanjala Habib Sadik (@devXsadik) | Role: Full-Stack Web & AI Developer',
    },
    {
      type: 'info',
      text: 'Type "help" to inspect available commands or click the suggested pills below.',
    },
  ]);
  const [input, setInput] = useState('');
  const [cmdIndex, setCmdIndex] = useState(-1);
  const [cmdQueue, setCmdQueue] = useState([]);
  const [isMaximized, setIsMaximized] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    setCmdQueue((prev) => [trimmed, ...prev]);
    setCmdIndex(-1);

    const newEntries = [...history, { type: 'prompt', text: `$ ${trimmed}` }];
    const lower = trimmed.toLowerCase();

    if (lower === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (lower === 'help') {
      newEntries.push({
        type: 'help_table',
        commands: HELP_COMMANDS,
      });
    } else if (lower === 'whoami' || lower === 'about') {
      newEntries.push({
        type: 'output',
        text: `Hanjala Habib Sadik (@devXsadik)\nB.Sc. in Computer Science & Engineering @ Daffodil International University (DIU)\nFull-Stack Developer passionate about scalable web architecture, real-time systems (Socket.io), and practical GenAI integrations.\nLocation: Dhaka, Bangladesh (UTC+6)`,
      });
    } else if (lower === 'skills') {
      newEntries.push({
        type: 'output',
        text: `CORE TECHNICAL STACK:\n• Frontend: React 18/19, Next.js, TypeScript, Tailwind CSS, Vite, Redux\n• Backend: Node.js, Express, REST APIs, Socket.io, JWT, Nodemailer\n• Databases: MongoDB, Firebase Firestore, MySQL, Redis\n• AI & Utilities: Google GenAI (Gemini), Python, FastAPI, Pandas, Docker, Git, Vercel`,
      });
    } else if (lower === 'projects') {
      newEntries.push({
        type: 'output',
        text: `FEATURED REPOSITORIES (@devXsadik):\n1. [TicketAnalyzer AI] -> Python, FastAPI, Google GenAI, React (https://team-binary-diu-ticket-analyzer.vercel.app)\n2. [CricketHub-BD] -> React 19, Express, MongoDB, Socket.io (https://crickethub-bd.vercel.app)\n3. [Dataset File Converter] -> Python, Pandas, Node.js Batch Engine (https://dataforge-binary.vercel.app)\n4. [bd-map-explorer] -> Official NPM Package for 64-District SVG Maps (npm i bd-map-explorer)\n5. [Boi Poka] -> Online Book Discovery Platform (https://boipokabd2026.vercel.app)`,
      });
    } else if (lower === 'run ticket-analyzer.py' || lower === 'triage' || lower === 'ai') {
      newEntries.push({
        type: 'simulation',
        title: '🤖 Executing TicketAnalyzer AI Engine (Google GenAI Model v1.5)',
        steps: [
          'Loading support ticket payload #TK-8942 ("System crash when exporting large CSV dataset")...',
          'Tokenizing & running sentiment classification -> Sentiment Score: 94% FRUSTRATED',
          'Evaluating severity matrix against SLA policies -> Assigned Priority: 🔴 URGENT',
          'Querying historical knowledge base graphs -> Root cause identified: Memory buffer overflow in chunked stream.',
          'Generating automated 1-click remediation script for customer support rep... [DONE in 420ms]',
        ],
      });
    } else if (lower === 'resume' || lower === 'cv') {
      newEntries.push({
        type: 'output',
        text: `EXECUTIVE CAREER SUMMARY:\n• Proven experience building full-stack production systems handling real-time WebSockets and AI triage pipelines.\n• Published open-source NPM package (bd-map-explorer) utilized by React developers across Bangladesh.\n• Available for Full-Time, Contract, and High-Impact Software Engineering Roles immediately.`,
      });
    } else if (lower === 'github') {
      newEntries.push({
        type: 'output',
        text: `GitHub Profile: https://github.com/devXsadik (@devXsadik)\nTotal Repositories: 18+ Active | Core Focus: React, Python, GenAI, and Real-Time Architectures.`,
      });
    } else if (lower === 'contact' || lower === 'email') {
      newEntries.push({
        type: 'output',
        text: `Direct Email: Sadik.work.bd@gmail.com\nLinkedIn: /in/hanjala-habib-sadik\nTelegram: @devXsadik_bot (Connected via live Make.com webhook bridge)`,
      });
    } else {
      newEntries.push({
        type: 'error',
        text: `zsh: command not found: ${trimmed}. Type "help" to inspect valid system commands.`,
      });
    }

    setHistory(newEntries);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdQueue.length > 0 && cmdIndex < cmdQueue.length - 1) {
        const nextIdx = cmdIndex + 1;
        setCmdIndex(nextIdx);
        setInput(cmdQueue[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIndex > 0) {
        const nextIdx = cmdIndex - 1;
        setCmdIndex(nextIdx);
        setInput(cmdQueue[nextIdx]);
      } else if (cmdIndex === 0) {
        setCmdIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={`dark-terminal relative w-full ${isMaximized ? 'h-[94vh] max-w-6xl' : 'h-[550px] max-w-4xl'} rounded-2xl bg-[#090d16] text-[#e2e8f0] border border-zinc-800 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 font-mono`}
        style={{ backgroundColor: '#090d16', color: '#e2e8f0' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mac OS Window Titlebar */}
        <div className="h-11 bg-[#111827] border-b border-zinc-800 px-4 flex items-center justify-between select-none shrink-0" style={{ backgroundColor: '#111827' }}>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center text-[8px] text-black transition-colors"
            >
              ×
            </button>
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 flex items-center justify-center text-[8px] text-black transition-colors"
            >
              −
            </button>
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 flex items-center justify-center text-[8px] text-black transition-colors"
            >
              +
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 tracking-wider">
            <TerminalIcon size={14} className="text-emerald-400" />
            <span>devXsadik@darwin: ~ (zsh)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="text-zinc-400 hover:text-white p-1 rounded transition-colors hidden sm:block"
              title="Toggle Maximize"
            >
              {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-1 rounded transition-colors"
              title="Close Terminal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div
          className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm bg-[#09090b] text-zinc-300 select-text cursor-text scrollbar-thin"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((entry, idx) => {
            if (entry.type === 'system') {
              return (
                <div key={idx} className="text-emerald-400 font-bold leading-relaxed">
                  {entry.text}
                </div>
              );
            }
            if (entry.type === 'info') {
              return (
                <div key={idx} className="text-zinc-400 italic text-xs border-l-2 border-emerald-500/40 pl-3 py-0.5">
                  {entry.text}
                </div>
              );
            }
            if (entry.type === 'prompt') {
              return (
                <div key={idx} className="text-white font-bold flex items-center gap-2 mt-2">
                  <span className="text-emerald-400">devXsadik@darwin:~$</span>
                  <span>{entry.text.replace('$ ', '')}</span>
                </div>
              );
            }
            if (entry.type === 'error') {
              return (
                <div key={idx} className="text-rose-400 pl-4 py-1 border-l-2 border-rose-500/50">
                  {entry.text}
                </div>
              );
            }
            if (entry.type === 'help_table') {
              return (
                <div key={idx} className="pl-2 sm:pl-4 py-2 space-y-2 bg-zinc-900/40 rounded-xl border border-zinc-800/80 my-2">
                  <div className="text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Sparkles size={13} /> Available Commands:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {entry.commands.map((c) => (
                      <div
                        key={c.cmd}
                        onClick={() => handleCommand(c.cmd)}
                        className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-emerald-500/40 cursor-pointer transition-all flex flex-col justify-between group"
                      >
                        <span className="text-emerald-300 font-bold font-mono group-hover:underline block mb-1">
                          {c.cmd}
                        </span>
                        <span className="text-[11px] text-zinc-400 leading-tight">
                          {c.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            if (entry.type === 'simulation') {
              return (
                <div key={idx} className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-zinc-900 border border-indigo-500/30 my-2 space-y-2.5">
                  <div className="font-bold text-indigo-300 flex items-center gap-2 text-xs sm:text-sm">
                    <Sparkles className="text-indigo-400 animate-spin shrink-0" size={16} />
                    <span>{entry.title}</span>
                  </div>
                  <div className="space-y-1.5 pl-2 text-xs text-zinc-300 font-mono">
                    {entry.steps.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2">
                        <span className="text-indigo-400 font-bold mt-0.5">[{sIdx + 1}/5]</span>
                        <span className={step.includes('🔴 URGENT') || step.includes('FRUSTRATED') ? 'text-rose-300 font-semibold' : ''}>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <div key={idx} className="pl-4 py-1 text-zinc-300 whitespace-pre-wrap leading-relaxed border-l border-zinc-800">
                {entry.text}
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="bg-zinc-900/60 border-t border-zinc-800/80 px-4 py-2 flex items-center gap-2 overflow-x-auto select-none shrink-0 scrollbar-none">
          <span className="text-[11px] text-zinc-400 font-semibold uppercase tracking-wider shrink-0 mr-1">
            Quick Actions:
          </span>
          {['help', 'whoami', 'skills', 'projects', 'run ticket-analyzer.py', 'resume', 'clear'].map((quickCmd) => (
            <button
              key={quickCmd}
              onClick={() => handleCommand(quickCmd)}
              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-emerald-500/20 border border-zinc-700/80 hover:border-emerald-500/40 text-[11px] text-zinc-300 hover:text-emerald-300 transition-all shrink-0 font-mono flex items-center gap-1.5"
            >
              {quickCmd.includes('run') && <Play size={10} className="text-emerald-400 fill-emerald-400" />}
              <span>{quickCmd}</span>
            </button>
          ))}
        </div>

        {/* Terminal Input Footer */}
        <div className="h-13 bg-zinc-900 border-t border-zinc-800 px-4 flex items-center gap-3 shrink-0">
          <span className="text-emerald-400 font-bold select-none flex items-center gap-1.5">
            <span>devXsadik@darwin:~$</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' or click a command pill..."
            className="flex-1 bg-transparent border-none outline-none text-white text-xs sm:text-sm font-mono placeholder:text-zinc-600 focus:ring-0"
            autoFocus
          />
          <button
            onClick={() => handleCommand(input)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1 transition-all"
          >
            <span>Run</span>
            <CornerDownLeft size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TerminalModal;
