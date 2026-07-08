import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="font-mono text-8xl font-bold text-emerald-500/20 mb-4 select-none">404</p>
        <h1 className="font-display text-3xl font-bold text-zinc-100 mb-3">
          Page Not Found
        </h1>
        <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="/" className="btn-primary">
            <Home size={16} />
            Go Home
          </a>
          <button
            onClick={() => window.history.back()}
            className="btn-ghost"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
