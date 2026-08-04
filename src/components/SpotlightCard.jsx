import React from 'react';
import useMouseSpotlight from '../hooks/useMouseSpotlight';

/**
 * SpotlightCard is a premium card component that tracks the mouse position.
 * It uses radial gradients to create an interactive glowing border and background overlay.
 */
export default function SpotlightCard({ children, className = '', spotlightColor = 'var(--spotlight-color)' }) {
  const { x, y, handleMouseMove } = useMouseSpotlight();

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative rounded-xl border border-card-border bg-card-bg overflow-hidden p-6 transition-all duration-300 hover:border-white/10 ${className}`}
    >
      {/* Background Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${x}px ${y}px, ${spotlightColor}, transparent 80%)`
        }}
      />

      {/* Radial Border Highlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(350px circle at ${x}px ${y}px, rgba(255, 255, 255, 0.08), transparent 80%)`
        }}
      />

      {/* Card Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
