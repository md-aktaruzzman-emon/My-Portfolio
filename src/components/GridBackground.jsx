import React from 'react';

/**
 * Clean architectural background backdrop with a single subtle top atmospheric hairline
 * (avoids stock grid/dot meshes and stacked radial glow orbs).
 */
export default function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 -z-50 pointer-events-none bg-background"
    >
      <div
        className="absolute inset-x-0 top-0 h-[420px] opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, var(--accent-soft), transparent 75%)'
        }}
      />
    </div>
  );
}
