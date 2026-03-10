"use client";

/**
 * Constellation-like node diagram in the hero.
 * Reflects systems thinking + AI.
 */
export function HeroAmbientShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Constellation-like node diagram — systems thinking */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(400px,80vw)] h-[min(300px,60vw)] opacity-[0.12]"
        viewBox="0 0 200 150"
        fill="none"
      >
        {/* Nodes */}
        <circle cx="100" cy="75" r="2" fill="rgba(0,0,0,0.4)" />
        <circle cx="50" cy="40" r="1.5" fill="rgba(0,0,0,0.3)" />
        <circle cx="150" cy="50" r="1.5" fill="rgba(0,0,0,0.3)" />
        <circle cx="60" cy="110" r="1.5" fill="rgba(0,0,0,0.3)" />
        <circle cx="140" cy="100" r="1.5" fill="rgba(0,0,0,0.3)" />
        <circle cx="30" cy="75" r="1" fill="rgba(0,0,0,0.25)" />
        <circle cx="170" cy="80" r="1" fill="rgba(0,0,0,0.25)" />
        {/* Connections */}
        <line x1="100" y1="75" x2="50" y2="40" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
        <line x1="100" y1="75" x2="150" y2="50" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
        <line x1="100" y1="75" x2="60" y2="110" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
        <line x1="100" y1="75" x2="140" y2="100" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
        <line x1="50" y1="40" x2="60" y2="110" stroke="rgba(0,0,0,0.12)" strokeWidth="0.4" />
        <line x1="150" y1="50" x2="140" y2="100" stroke="rgba(0,0,0,0.12)" strokeWidth="0.4" />
        <line x1="30" y1="75" x2="50" y2="40" stroke="rgba(0,0,0,0.1)" strokeWidth="0.4" />
        <line x1="170" y1="80" x2="150" y2="50" stroke="rgba(0,0,0,0.1)" strokeWidth="0.4" />
      </svg>
    </div>
  );
}
