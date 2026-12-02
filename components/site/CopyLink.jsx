'use client';
import { useState } from 'react';

export default function CopyLink({ className = '' }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href.split('#')[0]);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {}
  };
  return <button type="button" onClick={copy} className={className} aria-live="polite">{done ? 'Link copied' : 'Copy link'}</button>;
}
