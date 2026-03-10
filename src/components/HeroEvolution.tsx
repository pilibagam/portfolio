"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "Interfaces",
    description: "Digital products & healthcare platforms",
    isCurrent: false,
  },
  {
    title: "Systems",
    description: "CREE Hub · Sustainable construction ecosystem",
    isCurrent: false,
  },
  {
    title: "AI-Integrated Design",
    description:
      "Designing platforms where intelligence supports workflows and decisions",
    isCurrent: true,
  },
] as const;

/**
 * Horizontal wave — viewBox "0 0 1200 120"
 * Peaks at x = 200, 600, 1000 (= 1/6, 1/2, 5/6 of 1200)
 * which aligns precisely with centers of a 3-column equal grid.
 * Troughs at x = 400 (y=108) and x = 800 (y=108).
 */
const WAVE_H =
  "M 0,70 C 75,70 125,18 200,18 C 275,18 325,108 400,108 C 475,108 525,18 600,18 C 675,18 725,108 800,108 C 875,108 925,18 1000,18 C 1075,18 1125,70 1200,70";

const NODES_H = [
  { cx: 200, cy: 18 },
  { cx: 600, cy: 18 },
  { cx: 1000, cy: 18 },
];

/**
 * Vertical wave — viewBox "0 0 24 360"
 * Peaks on left side at y = 80, 200, 320.
 * Content text is placed to the right, vertically centered at those y values.
 */
const WAVE_V =
  "M 12,0 C 12,35 4,58 4,80 C 4,102 20,118 20,140 C 20,162 4,178 4,200 C 4,222 20,238 20,260 C 20,282 4,298 4,320 C 4,342 12,355 12,360";

const NODES_V = [
  { cx: 4, cy: 80 },
  { cx: 4, cy: 200 },
  { cx: 4, cy: 320 },
];

// Approximate fraction of wave length at each peak — used to stagger node appearance
const PEAK_FRACTIONS_H = [1 / 6, 1 / 2, 5 / 6];
const WAVE_DRAW_MS = 1500;
const WAVE_DELAY_MS = 100;

export function HeroEvolution() {
  const sectionRef = useRef<HTMLElement>(null);
  const hPathRef = useRef<SVGPathElement>(null);
  const vPathRef = useRef<SVGPathElement>(null);
  const [visible, setVisible] = useState(false);

  // Trigger on scroll into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Draw wave left-to-right when visible
  useEffect(() => {
    if (!visible) return;

    [hPathRef.current, vPathRef.current].forEach((path) => {
      if (!path) return;
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      // Force reflow so the initial dashoffset is painted before the transition
      void path.getBoundingClientRect();
      path.style.transition = `stroke-dashoffset ${WAVE_DRAW_MS}ms cubic-bezier(0.4, 0, 0.2, 1) ${WAVE_DELAY_MS}ms`;
      path.style.strokeDashoffset = "0";
    });
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 border-t border-border/60"
      aria-label="Professional evolution"
    >
      {/* ── Section label ──────────────────────────────────────────────── */}
      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted/50 mb-10">
        My Evolution
      </p>

      {/* ── Desktop: horizontal wave ───────────────────────────────────── */}
      <div className="hidden sm:block">
        {/* Text row — 3 equal columns, centers aligned with wave peaks */}
        <div className="grid grid-cols-3 gap-4 mb-1">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="group flex flex-col items-center text-center gap-2.5 cursor-default px-4"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: visible
                  ? `opacity 500ms ease ${i * 160}ms, transform 500ms ease ${i * 160}ms`
                  : "none",
              }}
            >
              <h3
                className={[
                  "font-display text-xl lg:text-2xl leading-tight",
                  "transition-all duration-300 ease-out group-hover:-translate-y-1",
                  step.isCurrent
                    ? "text-foreground"
                    : "text-foreground/65 group-hover:text-foreground/90",
                ].join(" ")}
              >
                {step.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Wave SVG */}
        <svg
          width="100%"
          viewBox="0 0 1200 120"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
          className="overflow-visible"
        >
          <path
            ref={hPathRef}
            d={WAVE_H}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-border/50"
          />

          {NODES_H.map(({ cx, cy }, i) => {
            // Node appears when the wave front reaches it
            const nodeDelay =
              WAVE_DELAY_MS + WAVE_DRAW_MS * PEAK_FRACTIONS_H[i];

            return STEPS[i].isCurrent ? (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="5"
                fill="rgb(var(--color-pink))"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: visible
                    ? `opacity 350ms ease ${nodeDelay}ms`
                    : "none",
                }}
              />
            ) : (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="5"
                fill="rgb(var(--color-background))"
                stroke="rgb(var(--color-border))"
                strokeWidth="1.5"
                style={{
                  opacity: visible ? 0.75 : 0,
                  transition: visible
                    ? `opacity 350ms ease ${nodeDelay}ms`
                    : "none",
                }}
              />
            );
          })}
        </svg>
      </div>

      {/* ── Mobile: vertical wave ──────────────────────────────────────── */}
      <div className="sm:hidden relative flex" style={{ height: 360 }}>
        {/* Wave column */}
        <svg
          width="24"
          height="360"
          viewBox="0 0 24 360"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0"
          aria-hidden
        >
          <path
            ref={vPathRef}
            d={WAVE_V}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-border/50"
          />

          {NODES_V.map(({ cx, cy }, i) =>
            STEPS[i].isCurrent ? (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4"
                fill="rgb(var(--color-pink))"
                style={{ opacity: visible ? 1 : 0, transition: `opacity 400ms ease ${200 + i * 180}ms` }}
              />
            ) : (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4"
                fill="rgb(var(--color-background))"
                stroke="rgb(var(--color-border))"
                strokeWidth="1.5"
                style={{ opacity: visible ? 0.75 : 0, transition: `opacity 400ms ease ${200 + i * 180}ms` }}
              />
            )
          )}
        </svg>

        {/* Text items — absolute, vertically centered at each peak y */}
        <div className="relative flex-1 ml-5">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="absolute"
              style={{
                top: NODES_V[i].cy,
                transform: "translateY(-50%)",
                opacity: visible ? 1 : 0,
                transition: visible
                  ? `opacity 500ms ease ${i * 160}ms`
                  : "none",
              }}
            >
              <h3
                className={[
                  "font-display text-lg leading-tight",
                  step.isCurrent ? "text-foreground" : "text-foreground/65",
                ].join(" ")}
              >
                {step.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mt-1 max-w-[260px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
