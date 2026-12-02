'use client';
import { useEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { EASE } from './motion';
import ProjectCover from './ProjectCover';

// A small preview card that trails the cursor while a project row is hovered.
// Desktop only; hidden for reduced motion and touch screens.
export default function HoverPreview({ project, label = 'View project' }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  if (reduce) return null;
  return (
    <motion.div
      aria-hidden
      style={{ left: sx, top: sy }}
      className="pointer-events-none fixed z-30 hidden -translate-x-1/2 -translate-y-1/2 [@media(pointer:fine)]:md:block"
    >
      <AnimatePresence mode="popLayout">
        {project && (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative h-[225px] w-[360px] overflow-hidden rounded-[4px] shadow-2xl shadow-black/25"
          >
            <ProjectCover project={project} sizes="360px" compact className="h-full w-full" />
            {label && (
              <span className="absolute bottom-3 left-3 rounded-full bg-bg px-3 py-1 font-mono text-[11px] text-fg">{label}</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
