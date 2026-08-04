import React from 'react';

/**
 * GridBackground provides a futuristic developer-themed background using layered SVG grids,
 * fine dot patterns, and shifting radial glow backdrops to enhance visual depth.
 */
export default function GridBackground() {
  return (
    <div className="absolute inset-0 -z-50 overflow-hidden bg-[#09090B] pointer-events-none select-none">
      {/* Glow points (Ambient lights using theme CSS variables) */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[var(--glow-color-1)] glow-point" />
      <div className="absolute top-[30%] right-[-10%] h-[700px] w-[700px] rounded-full bg-[var(--glow-color-2)] glow-point" />
      <div className="absolute bottom-[10%] left-[15%] h-[600px] w-[600px] rounded-full bg-[var(--glow-color-1)] glow-point" />
      
      {/* Linear Grid Overlays */}
      <div 
        className="absolute inset-0 opacity-[0.07] animate-grid-fade"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 50% 50%, black 60%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 60%, transparent 100%)'
        }}
      />

      {/* Dotted Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)`,
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at 50% 30%, black 70%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 70%, transparent 100%)'
        }}
      />
    </div>
  );
}
