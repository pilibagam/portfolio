"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Configure your 3 portrait images here.
// label  → subtle overlay text that fades in on hover (keep it short, ≤10 chars)
// Once you have images 2 & 3, uncomment their lines and add the files to
// public/images/ (use jpg/webp, same 3:4 crop, similar lighting).
// ─────────────────────────────────────────────────────────────────────────────
const PORTRAITS = [
  { src: "/images/Tezza-8163.jpg",        label: "Portrait"   },
  // { src: "/images/portrait-workshop.jpg", label: "Leadership" },
  // { src: "/images/portrait-personal.jpg", label: "Curiosity"  },
] as const;

const HAS_CYCLE = PORTRAITS.length > 1;

export function HeroPortrait() {
  const [activeIdx,    setActiveIdx]    = useState(0);
  const [labelVisible, setLabelVisible] = useState(false);

  const parallaxRef = useRef<HTMLDivElement>(null);
  const tiltRef     = useRef<HTMLDivElement>(null);
  const phaseTimer  = useRef<ReturnType<typeof setTimeout>>();
  const cycleTimer  = useRef<ReturnType<typeof setTimeout>>();

  // ── Scroll parallax + tilt ─────────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        // Vertical drift — clamp at 26px
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translateY(${Math.min(y * 0.11, 26)}px)`;
        }
        // Tilt: starts at 3deg, reduces slightly as user scrolls, max change 2deg
        if (tiltRef.current) {
          const tilt = 3 - Math.min(y * 0.004, 2);
          tiltRef.current.style.transform = `rotate(${tilt}deg)`;
        }
        rafId = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // ── Hover cycling — only active when 2+ images are configured ──────────────
  const handleMouseEnter = () => {
    if (!HAS_CYCLE) return;
    setLabelVisible(true);

    // Step 1 → fade to image 2 after a short pause
    phaseTimer.current = setTimeout(() => {
      setActiveIdx(1);

      // Step 2 → fade to image 3 (if present) after image 2 has been shown
      if (PORTRAITS.length >= 3) {
        cycleTimer.current = setTimeout(() => setActiveIdx(2), 2400);
      }
    }, 400);
  };

  const handleMouseLeave = () => {
    if (!HAS_CYCLE) return;
    clearTimeout(phaseTimer.current);
    clearTimeout(cycleTimer.current);
    setLabelVisible(false);
    // Short delay before resetting so the fade-out is graceful
    setTimeout(() => setActiveIdx(0), 150);
  };

  return (
    // Outer wrapper — receives scroll parallax via direct style mutation (no re-render)
    <div
      ref={parallaxRef}
      className="will-change-transform select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-hidden
    >
      {/*
        Tilt wrapper — only rotates on lg+ screens.
        Kept separate from the parallax wrapper so transforms don't conflict.
      */}
      <div ref={tiltRef} className="lg:rotate-[3deg] will-change-transform">

        {/* Clip + shadow container */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            borderRadius: "10px",
            aspectRatio: "3 / 4",
            boxShadow:
              "0 28px 70px rgba(0,0,0,0.10), 0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          {/* Image layers — crossfade via opacity */}
          {PORTRAITS.map((img, idx) => (
            <div
              key={img.src}
              className="absolute inset-0"
              style={{
                opacity: idx === activeIdx ? 1 : 0,
                transition: "opacity 540ms ease-in-out",
                willChange: "opacity",
              }}
            >
              <Image
                src={img.src}
                alt={
                  idx === 0
                    ? "Pilar Barrantes"
                    : `Pilar Barrantes — ${img.label}`
                }
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 360px"
                priority={idx === 0}
              />
            </div>
          ))}

          {/*
            Subtle label overlay — bottom-right corner, visible on hover.
            Intentionally minimal: no badge, no background, just text.
            Only rendered when there are multiple images to cycle through.
          */}
          {HAS_CYCLE && (
            <span
              className="absolute bottom-4 right-4 pointer-events-none
                text-[0.6rem] font-sans text-white/65 tracking-[0.16em] uppercase"
              style={{
                opacity: labelVisible ? 1 : 0,
                transition: "opacity 450ms ease-in-out",
              }}
            >
              {PORTRAITS[activeIdx]?.label ?? ""}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
