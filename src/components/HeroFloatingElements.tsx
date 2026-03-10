"use client";

/**
 * Floating decorative elements for the hero section.
 * Simple line illustrations with soft shadows, neutral colors, subtle rotation.
 * Each element floats with translateY 3–8px over 8–14s, ease-in-out.
 */

const floatingElements = [
  {
    id: "system-diagram",
    className: "absolute w-14 h-14 -rotate-[3deg] top-[30%] right-[5%] sm:top-[28%] sm:right-[8%] animate-float-1",
    content: (
      <svg viewBox="0 0 56 56" fill="none" className="w-full h-full text-muted/40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="36" y="4" width="16" height="16" rx="2" />
        <rect x="4" y="36" width="16" height="16" rx="2" />
        <rect x="36" y="36" width="16" height="16" rx="2" />
        <path d="M20 12h16M20 44h16M12 20v16M44 20v16" strokeOpacity="0.5" />
      </svg>
    ),
  },
  {
    id: "dashboard-fragment",
    className: "absolute w-12 h-12 rotate-[4deg] top-[50%] right-[3%] sm:right-[5%] animate-float-2",
    content: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full text-muted/35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="40" height="8" rx="1" />
        <rect x="4" y="20" width="18" height="20" rx="1" />
        <rect x="26" y="20" width="18" height="20" rx="1" />
        <path d="M8 12h8M8 26h6M26 26h6" strokeOpacity="0.6" />
      </svg>
    ),
  },
  {
    id: "travel-icon",
    className: "absolute w-10 h-10 -rotate-[5deg] bottom-[25%] right-[15%] sm:bottom-[20%] sm:right-[20%] animate-float-3",
    content: (
      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-muted/40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 4v32M4 20h32" />
        <circle cx="20" cy="20" r="6" strokeOpacity="0.7" />
        <path d="M20 14v-4M20 26v4M14 20h-4M26 20h4" strokeOpacity="0.5" />
      </svg>
    ),
  },
  {
    id: "jewelry-sketch",
    className: "absolute w-11 h-11 rotate-[2deg] bottom-[18%] right-[10%] sm:right-[12%] animate-float-4",
    content: (
      <svg viewBox="0 0 44 44" fill="none" className="w-full h-full text-muted/35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="22" cy="22" rx="12" ry="14" />
        <path d="M22 8v6M22 30v6M10 22h6M28 22h6" strokeOpacity="0.6" />
        <circle cx="22" cy="22" r="3" strokeOpacity="0.7" />
      </svg>
    ),
  },
  {
    id: "book-icon",
    className: "absolute w-9 h-9 -rotate-[4deg] top-[45%] right-[25%] sm:top-[42%] sm:right-[28%] animate-float-5",
    content: (
      <svg viewBox="0 0 36 36" fill="none" className="w-full h-full text-muted/40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 6h24v24H6z" />
        <path d="M6 12h24M6 18h18M6 24h14" strokeOpacity="0.7" />
      </svg>
    ),
  },
];

export function HeroFloatingElements() {
  return (
    <div className="absolute top-20 right-0 bottom-0 left-0 overflow-hidden pointer-events-none" aria-hidden>
      {floatingElements.map(({ id, className, content }) => (
        <div
          key={id}
          className={`${className} pointer-events-auto transition-all duration-200 hover:scale-105 hover:shadow-md`}
          style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}
        >
          <div className="p-2 rounded-xl bg-background/80 backdrop-blur-sm border border-border/40 shadow-sm">
            {content}
          </div>
        </div>
      ))}
    </div>
  );
}
