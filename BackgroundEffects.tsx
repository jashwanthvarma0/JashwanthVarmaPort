'use client';

import { useMemo } from 'react';

/**
 * Fixed, full-viewport ambient background: near-black base, a soft red
 * radial glow, a handful of slow-floating dust particles, plus a grain
 * texture and vignette (defined in globals.css). Kept intentionally subtle
 * per the brief — this should read as atmosphere, not decoration.
 */
export default function BackgroundEffects() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 10,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-base">
      {/* base + radial crimson glow */}
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute left-1/2 top-1/3 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[30vw] w-[30vw] translate-x-1/4 translate-y-1/4 rounded-full bg-crimson/10 blur-[100px]" />

      {/* dust particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute animate-float rounded-full bg-accent/40"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}

      {/* grain + vignette (see globals.css) */}
      <div className="grain-overlay animate-grain" />
      <div className="vignette" />
    </div>
  );
}
