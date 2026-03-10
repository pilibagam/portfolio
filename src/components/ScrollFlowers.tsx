"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative flowers arranged around the hero perimeter.
 *
 * Depth is conveyed through three zero-cost cues:
 *   FRONT (depth 2) — large, vivid, fastest scroll parallax
 *   MID   (depth 1) — medium, mid opacity, normal speed
 *   BACK  (depth 0) — small, faint, slowest speed + 1px static blur
 *
 * The static blur on back-layer flowers never changes, so it renders
 * once and incurs no per-frame cost beyond the already-composited layer.
 *
 * Non-overlap verified at a 1440 × 640 px hero viewport.
 */

const BLUSH = "#F3C1CF"; // muted blush
const WARM  = "#E7D6CE"; // warm neutral

const FLOWER_PATH =
  "M186.4 0.113285C228.523 -2.89638 228.969 55.1389 228.969 76.5254C228.969 93.4224 221.456 96.4554 210.309 100.824C199.17 105.19 174.027 111.65 173.986 111.66C233.976 130.259 227.717 180.339 227.717 199.119C227.717 208.517 222.082 217.273 209.562 220.783C205.628 221.886 193.181 224.23 170.751 227.289C148.32 230.349 134.937 209.289 128.743 193.249C122.563 177.244 116.027 157.641 115.998 157.555C116.009 157.652 118.156 176.626 113.785 193.249C109.403 209.915 101.891 228.541 88.1191 228.541H40.3261C21.9671 228.541 7.36521 214.143 1.88767 197.978C0.825627 193.941 -3.25193 180.056 5.07419 162.92C14.2515 144.032 48.088 115.35 58.0713 108.976C48.7252 108.338 20.9411 117.656 9.86912 111.66C-2.02468 105.219 -0.145448 63.2593 0.479468 52.6357C2.35749 20.7099 59.4975 58.9674 73.9414 67.6787L35.0703 24.9727C16.7181 3.55563 33.031 0.113305 43.9912 0.113285H94.9697C124.282 -0.524129 135.116 17.9611 134.478 29.4346V58.1182C137.877 39.2083 168.558 1.38826 186.4 0.113285ZM98.1347 76.4238C87.0716 76.4239 78.1028 85.392 78.1025 96.4551C78.1025 107.518 87.0714 116.487 98.1347 116.487C109.198 116.487 118.167 107.518 118.167 96.4551C118.167 85.392 109.198 76.4238 98.1347 76.4238Z";

const STAR_PATH =
  "M171.26 223.161L105.166 159.786C104.012 158.68 102.311 158.366 100.838 158.99L11.21 196.936C7.65416 198.442 4.24029 194.533 6.21017 191.212L55.2251 108.575C56.1267 107.055 55.9239 105.123 54.7261 103.823L11.5499 56.9749C9.08021 54.2952 11.1881 49.9781 14.82 50.2777L96.1751 56.987C97.4209 57.0898 98.6431 56.6042 99.4788 55.6745L145.783 4.15794C148.021 1.66902 152.143 2.86391 152.702 6.1634L162.268 62.5995C162.457 63.7146 163.109 64.6976 164.064 65.3051L221.493 101.87C224.228 103.612 223.864 107.712 220.865 108.945L169.492 130.051C167.818 130.738 166.814 132.464 167.044 134.259L177.996 219.766C178.475 223.508 173.983 225.772 171.26 223.161Z";

type FlowerConfig = {
  size: number;
  pos: React.CSSProperties;
  color: string;
  opacity: number;
  flip: string;
  speed: number;
  direction: 1 | -1;
  initialRotation: number;
  /** Static CSS blur in px. Applied once to "far" flowers for depth illusion. */
  blur?: number;
};

const FLOWERS: FlowerConfig[] = [
  // ── FRONT layer — large, close, scroll fastest ────────────────────────

  // Top-right: dominant anchor, partially off-screen
  {
    size: 305,
    pos: { top: "-70px", right: "-68px" },
    color: BLUSH,
    opacity: 0.36,
    flip: "",
    speed: 0.20,
    direction: 1,
    initialRotation: 8,
  },
  // Lower-left: large counterweight
  {
    size: 210,
    pos: { top: "calc(60% - 105px)", left: "-52px" },
    color: BLUSH,
    opacity: 0.32,
    flip: "scaleX(-1)",
    speed: 0.17,
    direction: -1,
    initialRotation: -18,
  },

  // ── MID layer — medium, moderate parallax ────────────────────────────

  // Upper-left: offset above the center column
  {
    size: 158,
    pos: { top: "-18px", left: "-32px" },
    color: WARM,
    opacity: 0.30,
    flip: "scaleY(-1)",
    speed: 0.13,
    direction: -1,
    initialRotation: -28,
  },
  // Center-left: fills vertical gap between UL and LL
  {
    size: 120,
    pos: { top: "calc(36% - 60px)", left: "-20px" },
    color: BLUSH,
    opacity: 0.28,
    flip: "scale(-1,-1)",
    speed: 0.18,
    direction: 1,
    initialRotation: 48,
  },
  // Center-right: small accent floating near text edge
  {
    size: 102,
    pos: { top: "calc(46% - 51px)", right: "52px" },
    color: WARM,
    opacity: 0.28,
    flip: "scaleY(-1)",
    speed: 0.22,
    direction: 1,
    initialRotation: 55,
  },
  // Lower-right: balances the lower-left large flower
  {
    size: 138,
    pos: { top: "calc(70% - 69px)", right: "-24px" },
    color: BLUSH,
    opacity: 0.30,
    flip: "scale(-1,-1)",
    speed: 0.11,
    direction: -1,
    initialRotation: 72,
  },

  // ── BACK layer — small, faint, slowest, 1px blur for depth ───────────

  // Scattered upper interior — feels like a distant flower behind the scene
  {
    size: 84,
    pos: { top: "calc(20% - 42px)", left: "calc(22% - 42px)" },
    color: WARM,
    opacity: 0.26,
    flip: "scaleX(-1)",
    speed: 0.07,
    direction: 1,
    initialRotation: 32,
    blur: 1,
  },
  // Scattered lower-right interior
  {
    size: 78,
    pos: { top: "calc(58% - 39px)", right: "calc(22% - 39px)" },
    color: BLUSH,
    opacity: 0.24,
    flip: "",
    speed: 0.06,
    direction: -1,
    initialRotation: -38,
    blur: 1,
  },
];

export function ScrollFlowers() {
  const refs = useRef<(HTMLDivElement | null)[]>(FLOWERS.map(() => null));

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        FLOWERS.forEach(({ speed, direction, initialRotation, flip }, i) => {
          const el = refs.current[i];
          if (!el) return;
          const deg = initialRotation + scrollY * speed * direction;
          el.style.transform = flip
            ? `rotate(${deg}deg) ${flip}`
            : `rotate(${deg}deg)`;
        });
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="scroll-flowers hidden lg:block absolute inset-0 pointer-events-none" aria-hidden>
      {FLOWERS.map((f, i) => (
        <div
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          style={{
            position: "absolute",
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            transform: f.flip
              ? `rotate(${f.initialRotation}deg) ${f.flip}`
              : `rotate(${f.initialRotation}deg)`,
            filter: f.blur ? `blur(${f.blur}px)` : undefined,
            willChange: "transform",
            ...f.pos,
          }}
        >
          {/* Light mode: flowers (blush/warm) */}
          <svg
            viewBox="0 0 228 228"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="dark:hidden absolute inset-0 w-full h-full"
          >
            <path d={FLOWER_PATH} fill={f.color} />
          </svg>
          {/* Dark mode: stars — use accent (blue) via CSS variable */}
          <svg
            viewBox="0 0 228 228"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="hidden dark:block absolute inset-0 w-full h-full scroll-flowers-star"
            style={{ fill: "rgb(var(--color-pink))" }}
          >
            <path d={STAR_PATH} />
          </svg>
        </div>
      ))}
    </div>
  );
}
