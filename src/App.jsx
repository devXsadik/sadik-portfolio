import React, { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ErrorBoundary from './components/ErrorBoundary';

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
  return (
    <ErrorBoundary>
      <div className="relative overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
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
      </div>
    </ErrorBoundary>
  );
}
