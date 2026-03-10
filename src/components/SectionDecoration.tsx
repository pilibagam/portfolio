/**
 * Subtle decorative elements between sections.
 * Small stars, dots, shapes — minimal, low opacity.
 */

interface SectionDecorationProps {
  variant?: "dots" | "stars" | "shapes";
  className?: string;
}

const dotPattern = (
  <div className="flex items-center justify-center gap-2 py-4" aria-hidden>
    <span className="w-1 h-1 rounded-full bg-muted/25" />
    <span className="w-1.5 h-1.5 rounded-full bg-muted/20" />
    <span className="w-1 h-1 rounded-full bg-muted/25" />
    <span className="w-1 h-1 rounded-full bg-muted/15" />
    <span className="w-1.5 h-1.5 rounded-full bg-muted/20" />
    <span className="w-1 h-1 rounded-full bg-muted/25" />
  </div>
);

const starPattern = (
  <div className="flex items-center justify-center gap-3 py-4" aria-hidden>
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" className="text-muted/20">
      <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" />
    </svg>
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" className="text-muted/15">
      <path d="M4 0L4.8 3L8 4L4.8 5L4 8L3.2 5L0 4L3.2 3L4 0Z" />
    </svg>
    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="text-muted/18">
      <path d="M5 0L6 3.5L10 5L6 6.5L5 10L4 6.5L0 5L4 3.5L5 0Z" />
    </svg>
  </div>
);

const shapePattern = (
  <div className="flex items-center justify-center gap-4 py-4" aria-hidden>
    <span className="w-2 h-2 rounded-sm bg-muted/20 rotate-45" />
    <span className="w-1.5 h-1.5 rounded-full bg-muted/15" />
    <span className="w-2 h-2 border border-muted/20 rounded-sm" />
    <span className="w-1.5 h-1.5 rounded-full bg-muted/15" />
    <span className="w-2 h-2 rounded-sm bg-muted/20 -rotate-45" />
  </div>
);

export function SectionDecoration({ variant = "dots", className = "" }: SectionDecorationProps) {
  const content = variant === "stars" ? starPattern : variant === "shapes" ? shapePattern : dotPattern;
  return <div className={className}>{content}</div>;
}
