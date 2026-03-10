"use client";

import { useEffect, useRef, useState } from "react";

const FLOWER_PATH =
  "M186.4 0.113285C228.523 -2.89638 228.969 55.1389 228.969 76.5254C228.969 93.4224 221.456 96.4554 210.309 100.824C199.17 105.19 174.027 111.65 173.986 111.66C233.976 130.259 227.717 180.339 227.717 199.119C227.717 208.517 222.082 217.273 209.562 220.783C205.628 221.886 193.181 224.23 170.751 227.289C148.32 230.349 134.937 209.289 128.743 193.249C122.563 177.244 116.027 157.641 115.998 157.555C116.009 157.652 118.156 176.626 113.785 193.249C109.403 209.915 101.891 228.541 88.1191 228.541H40.3261C21.9671 228.541 7.36521 214.143 1.88767 197.978C0.825627 193.941 -3.25193 180.056 5.07419 162.92C14.2515 144.032 48.088 115.35 58.0713 108.976C48.7252 108.338 20.9411 117.656 9.86912 111.66C-2.02468 105.219 -0.145448 63.2593 0.479468 52.6357C2.35749 20.7099 59.4975 58.9674 73.9414 67.6787L35.0703 24.9727C16.7181 3.55563 33.031 0.113305 43.9912 0.113285H94.9697C124.282 -0.524129 135.116 17.9611 134.478 29.4346V58.1182C137.877 39.2083 168.558 1.38826 186.4 0.113285ZM98.1347 76.4238C87.0716 76.4239 78.1028 85.392 78.1025 96.4551C78.1025 107.518 87.0714 116.487 98.1347 116.487C109.198 116.487 118.167 107.518 118.167 96.4551C118.167 85.392 109.198 76.4238 98.1347 76.4238Z";

const STAR_PATH =
  "M171.26 223.161L105.166 159.786C104.012 158.68 102.311 158.366 100.838 158.99L11.21 196.936C7.65416 198.442 4.24029 194.533 6.21017 191.212L55.2251 108.575C56.1267 107.055 55.9239 105.123 54.7261 103.823L11.5499 56.9749C9.08021 54.2952 11.1881 49.9781 14.82 50.2777L96.1751 56.987C97.4209 57.0898 98.6431 56.6042 99.4788 55.6745L145.783 4.15794C148.021 1.66902 152.143 2.86391 152.702 6.1634L162.268 62.5995C162.457 63.7146 163.109 64.6976 164.064 65.3051L221.493 101.87C224.228 103.612 223.864 107.712 220.865 108.945L169.492 130.051C167.818 130.738 166.814 132.464 167.044 134.259L177.996 219.766C178.475 223.508 173.983 225.772 171.26 223.161Z";

const PRINCIPLES = [
  {
    title: "Context before \u201cperfect UX\u201d",
    body: "\u201cPerfect UX\u201d is relative. It depends on the industry, the users, and what they are used to. Designing for construction professionals is not the same as designing for healthcare teams. A very minimal interface might look modern, but it can also feel unfamiliar or inefficient in certain contexts. I design around real behavior and real expectations, making sure the interface supports how people actually work.",
    align: "left",
  },
  {
    title: "Scope is part of the design",
    body: "Scope always evolves. Budgets shift, technical realities appear, timelines tighten. I am usually involved in defining and refining scope, negotiating priorities, and shaping MVPs that solve something concrete. Done is better than perfect, but that does not mean lowering the bar. It means focusing on what creates momentum now.",
    align: "right",
  },
  {
    title: "Build more with less",
    body: "For a long time, I worked as a UX team of one, closely with engineering. Everything I designed was shaped by technical constraints. Understanding development capabilities reduces rework and keeps roadmaps realistic. I try to push teams where it makes sense, and simplify where it saves effort. Not everything needs to be complex to be valuable.",
    align: "left",
  },
  {
    title: "Design should move the business",
    body: "I translate OKRs into product decisions. Design is successful when it makes daily work smoother and supports measurable progress. When teams do not have to worry about their tools, they can focus on what really matters.",
    align: "right",
  },
] as const;

const THRESHOLDS = [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1];

function PhilosophyIcon({ active, align }: { active: boolean; align: "left" | "right" }) {
  const iconStyle = {
    width: 24,
    height: 24,
    fill: "rgb(var(--color-pink))",
  };
  return (
    <span
      className="absolute top-0 pointer-events-none hidden sm:inline-block"
      style={{
        width: 24,
        height: 24,
        ...(align === "right" ? { right: -34 } : { left: -34 }),
        opacity: active ? 0.45 : 0,
        transform: active ? "rotate(0deg)" : "rotate(-15deg)",
        transition: "opacity 480ms ease-out, transform 520ms ease-out",
      }}
      aria-hidden
    >
      {/* Light mode: flower */}
      <svg
        viewBox="0 0 228 228"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="dark:hidden"
        style={iconStyle}
      >
        <path d={FLOWER_PATH} />
      </svg>
      {/* Dark mode: star (estrellita) */}
      <svg
        viewBox="0 0 228 228"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden dark:block"
        style={iconStyle}
      >
        <path d={STAR_PATH} />
      </svg>
    </span>
  );
}

export function DesignConstraints() {
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocks = blockRefs.current.filter(Boolean) as HTMLElement[];
    if (blocks.length === 0) return;

    const getMostVisible = (current: number): number => {
      const vh = window.innerHeight;
      const mid = vh / 2;
      let best = current;
      let bestScore = -1;
      blocks.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const visible = Math.max(0, Math.min(vh, r.bottom) - Math.max(0, r.top));
        const ratio = r.height > 0 ? visible / r.height : 0;
        const dist = Math.abs(r.top + r.height / 2 - mid);
        const score = ratio * 100 - dist * 0.1;
        if (ratio >= 0.25 && score > bestScore) {
          bestScore = score;
          best = i;
        }
      });
      return best;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => ({ index: blocks.indexOf(e.target as HTMLElement), ratio: e.intersectionRatio }))
          .filter((v) => v.index >= 0);
        if (visible.length === 0) return;
        const best = visible.reduce((a, b) => (a.ratio >= b.ratio ? a : b));
        setActiveIndex(best.index);
      },
      { threshold: THRESHOLDS }
    );

    blocks.forEach((el) => observer.observe(el));

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        setActiveIndex((prev) => getMostVisible(prev));
        rafId = null;
      });
    };

    requestAnimationFrame(() => setActiveIndex((prev) => getMostVisible(prev)));
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative py-24 sm:py-32 border-t border-border/60">
      <div className="relative pl-10 sm:pl-12 pr-10 sm:pr-12">
        <h2
          className="font-display font-medium text-2xl sm:text-3xl lg:text-[2rem]
            [letter-spacing:-0.3px] leading-[1.1] text-foreground mb-20 sm:mb-24"
        >
          My design philosophy
        </h2>

        <div className="flex flex-col">
          {PRINCIPLES.map((p, i) => (
            <article
              key={i}
              ref={(el) => { blockRefs.current[i] = el; }}
              className={[
                "relative flex flex-col max-w-[560px] pb-16 sm:pb-20 transition-colors duration-500 ease-out",
                i < PRINCIPLES.length - 1 ? "border-b border-border/40 mb-16 sm:mb-20" : "",
                p.align === "right" ? "self-end text-right" : "self-start text-left",
              ].join(" ")}
            >
              <PhilosophyIcon active={i === activeIndex} align={p.align} />

              <h3
                className={[
                  "font-display font-medium text-xl sm:text-2xl lg:text-[1.625rem]",
                  "[letter-spacing:-0.25px] leading-[1.15] mb-5 transition-colors duration-500 ease-out",
                  i === activeIndex ? "text-foreground" : "text-foreground/55",
                ].join(" ")}
              >
                {p.title}
              </h3>

              <p
                className={[
                  "text-sm leading-[1.8] font-light transition-colors duration-500 ease-out",
                  i === activeIndex ? "text-foreground/70" : "text-foreground/40",
                ].join(" ")}
              >
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
