import React, { lazy, Suspense, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ErrorBoundary from './components/ErrorBoundary';
import TerminalModal from './components/TerminalModal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';

// Lazy-load below-the-fold sections for faster initial paint
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const WhyWorkWithMe = lazy(() => import('./components/Testimonials'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const Chatbot = lazy(() => import('./components/Chatbot'));

// Minimal loading fallback — invisible since sections animate in anyway
const SectionFallback = () => (
  <div className="section-padding">
    <div className="section-container">
      <div className="h-64 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    </div>
  </div>
);

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative overflow-x-hidden">
        <Navbar
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenCommand={() => setIsCommandOpen(true)}
        />
        <main>
          <Hero
            onOpenTerminal={() => setIsTerminalOpen(true)}
            onOpenResume={() => setIsResumeOpen(true)}
          />
          <Suspense fallback={<SectionFallback />}>
            <About />
            <Skills />
            <Experience />
            <Projects />
            <WhyWorkWithMe />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Chatbot />
          <Footer />
        </Suspense>

        <TerminalModal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          onOpenTerminal={() => { setIsCommandOpen(false); setIsTerminalOpen(true); }}
          onOpenResume={() => { setIsCommandOpen(false); setIsResumeOpen(true); }}
        />
      </div>
    </ErrorBoundary>
  );
}
