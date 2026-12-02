'use client';
import { useEffect, useRef } from 'react';

// A quiet dot grid. Dots near the cursor grow, lean away and take the accent.
// Only redraws while something is moving.
export default function DotGrid({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const g = c.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches;
    const GAP = 28, R = 170;
    let w = 0, h = 0, raf = 0, mx = -999, my = -999, tx = -999, ty = -999, power = 0, want = 0, line = '', accent = '';

    const colours = () => {
      const s = getComputedStyle(document.documentElement);
      line = s.getPropertyValue('--line').trim();
      accent = s.getPropertyValue('--accent').trim();
    };
    const draw = () => {
      raf = 0;
      mx += (tx - mx) * 0.16;
      my += (ty - my) * 0.16;
      power += (want - power) * 0.08;
      g.clearRect(0, 0, w, h);
      g.fillStyle = line;
      const hot = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) {
        const d = Math.hypot(x - mx, y - my);
        if (power > 0.01 && d < R) hot.push([x, y, d]);
        else g.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
      }
      for (const [x, y, d] of hot) {
        const k = (1 - d / R) * power;
        const push = (k * 12) / (d || 1);
        g.globalAlpha = 0.35 + 0.65 * k;
        g.fillStyle = accent;
        g.beginPath();
        g.arc(x + (x - mx) * push, y + (y - my) * push, 1 + k * 1.8, 0, 6.283);
        g.fill();
      }
      g.globalAlpha = 1;
      if (Math.abs(tx - mx) + Math.abs(ty - my) > 0.4 || Math.abs(want - power) > 0.01) kick();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      kick();
    };
    const move = (e) => {
      const b = c.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (power < 0.02) { mx = tx; my = ty; }
      want = ty < h ? 1 : 0;
      if (b.bottom > 0) kick();
    };
    const theme = () => { colours(); kick(); };
    colours();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    window.addEventListener('themechange', theme);
    if (!still) window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('themechange', theme);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className={className} />;
}
