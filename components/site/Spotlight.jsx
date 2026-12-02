'use client';

// A card with a soft light that follows the cursor (styles in globals.css).
export default function Spotlight({ className = '', children, ...rest }) {
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`);
  };
  return <div onPointerMove={move} className={`spotlight ${className}`} {...rest}>{children}</div>;
}
