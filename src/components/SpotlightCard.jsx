import React from 'react';
import useMouseSpotlight from '../hooks/useMouseSpotlight';

/**
 * Surface card container with subtle pointer highlight and solid matte border hierarchy.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'var(--spotlight-color)'
}) {
  const { x, y, handleMouseMove } = useMouseSpotlight();

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative rounded-xl border border-border-subtle bg-surface overflow-hidden p-6 transition-colors duration-200 hover:border-border-strong ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(520px circle at ${x}px ${y}px, ${spotlightColor}, transparent 75%)`
        }}
      />

      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}
