import React, { useState, useEffect } from 'react';
import { Search, Terminal, FileText, Bot, Briefcase, Code, User, Mail, Home, ArrowRight, CornerDownLeft } from 'lucide-react';

const CommandPalette = ({ isOpen, onClose, onOpenTerminal, onOpenResume, onOpenChat }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = [
    { id: 'term', title: 'Launch Interactive Mac Terminal', category: 'System', icon: Terminal, action: () => { onClose(); onOpenTerminal?.(); } },
    { id: 'cv', title: 'Open Executive CV / Resume Viewer', category: 'System', icon: FileText, action: () => { onClose(); onOpenResume?.(); } },
    { id: 'ai', title: 'Ask Sadik AI Assistant & JD Matcher', category: 'System', icon: Bot, action: () => { onClose(); if (onOpenChat) onOpenChat(); else document.querySelector('[title*="AI"], [aria-label*="AI"], [aria-label*="Chat"]')?.click() || document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'nav-home', title: 'Navigate to Hero / Home', category: 'Navigation', icon: Home, action: () => { onClose(); document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'nav-about', title: 'Navigate to About & GitHub Activity', category: 'Navigation', icon: User, action: () => { onClose(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'nav-skills', title: 'Navigate to Tech Stack Ecosystem', category: 'Navigation', icon: Code, action: () => { onClose(); document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'nav-projects', title: 'Navigate to Featured Projects & Packages', category: 'Navigation', icon: Briefcase, action: () => { onClose(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'nav-contact', title: 'Navigate to Contact & Live Telegram Bridge', category: 'Navigation', icon: Mail, action: () => { onClose(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); } },
  ];

  const filtered = actions.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          setQuery('');
          setSelectedIndex(0);
        }
      }
      if (isOpen && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (idx) => {
    const target = filtered[idx];
    if (target) {
      target.action();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(selectedIndex);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800 bg-zinc-900/50">
          <Search size={18} className="text-emerald-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or jump to section... (e.g. terminal, projects)"
            className="flex-1 bg-transparent border-none outline-none text-zinc-100 placeholder:text-zinc-500 text-sm focus:ring-0"
            autoFocus
          />
          <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-400 font-mono select-none">
            ESC to close
          </span>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 scrollbar-thin">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-zinc-500 text-sm">
              No matching commands found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => {
              const ItemIcon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-white'
                      : 'hover:bg-zinc-900 border border-transparent text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-emerald-500 text-black font-bold' : 'bg-zinc-900 border border-zinc-800 text-emerald-400'
                    }`}>
                      <ItemIcon size={16} />
                    </span>
                    <div>
                      <div className="text-sm font-semibold flex items-center gap-2">
                        <span>{item.title}</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 font-mono">{item.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                    {isSelected && (
                      <span className="flex items-center gap-1 text-emerald-300">
                        <span>Run</span>
                        <CornerDownLeft size={13} />
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-zinc-900 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 select-none">
          <div className="flex items-center gap-2">
            <span>Navigation:</span>
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-[10px]">↑↓</span>
            <span>Select:</span>
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 font-mono text-[10px]">Enter</span>
          </div>
          <span>Executive Command Palette</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
