"use client";

const CAPABILITIES = [
  "UX Strategy",
  "Interaction Design",
  "Design Systems",
  "Usability Testing",
  "Information Architecture",
  "Journey Mapping",
  "Service Blueprinting",
  "Data Visualization",
  "Workshop Facilitation",
  "Accessibility",
  "Human–AI Interaction",
];

/** Rendered three times so the loop is seamless at all viewport widths. */
const TRACK = [...CAPABILITIES, ...CAPABILITIES, ...CAPABILITIES];

export function CapabilityCarousel() {
  return (
    <section className="py-14 sm:py-16 border-t border-border/60" aria-label="Capabilities">
      <p className="text-[0.65rem] font-mono uppercase tracking-[0.2em] text-muted/60 mb-8 px-4 sm:px-0">
        Capabilities
      </p>

      <div className="overflow-hidden" aria-hidden>
        <div className="capability-track flex items-center whitespace-nowrap min-w-max">
          {TRACK.map((label, i) => (
            <span
              key={i}
              className="capability-item inline-flex items-center gap-5 text-foreground/50
                font-display font-medium text-base sm:text-[1.0625rem]
                tracking-[0.01em] transition-all duration-300 ease-out
                hover:text-foreground/90 hover:-translate-y-[2px] select-none"
            >
              {label}
              <span className="text-foreground/20 font-sans font-light text-sm" aria-hidden>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
