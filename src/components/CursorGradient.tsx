"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle ambient glow that follows the cursor.
 * Optimized: uses transform (GPU) instead of changing gradient — no repaint per frame.
 * Stops RAF when idle to save CPU.
 */
export function CursorGradient() {
  const rafRef = useRef<number>();
  const targetPos = useRef({ x: 0, y: 0 });
  const smoothPos = useRef({ x: 0, y: 0 });
  const lastMoveTime = useRef(0);
  const idleRef    = useRef(false);
  const glowRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const root = document.documentElement;
    const initX = window.innerWidth / 2;
    const initY = window.innerHeight / 2;
    targetPos.current = { x: initX, y: initY };
    smoothPos.current = { x: initX, y: initY };
    lastMoveTime.current = Date.now();
    root.style.setProperty("--cursor-mx", `${initX}px`);
    root.style.setProperty("--cursor-my", `${initY}px`);

    const lerp          = 0.12;
    const idleThreshold = 800;
    const stopThreshold = 2500;

    const animate = () => {
      const now           = Date.now();
      const timeSinceMove = now - lastMoveTime.current;

      if (timeSinceMove > stopThreshold) {
        rafRef.current = undefined;
        return;
      }

      // Fade to 40 % opacity when idle; restore on movement
      if (timeSinceMove > idleThreshold && !idleRef.current) {
        idleRef.current = true;
        if (glowRef.current) glowRef.current.style.opacity = "0.4";
      } else if (timeSinceMove < idleThreshold && idleRef.current) {
        idleRef.current = false;
        if (glowRef.current) glowRef.current.style.opacity = "1";
      }

      smoothPos.current.x += (targetPos.current.x - smoothPos.current.x) * lerp;
      smoothPos.current.y += (targetPos.current.y - smoothPos.current.y) * lerp;

      root.style.setProperty("--cursor-mx", `${smoothPos.current.x}px`);
      root.style.setProperty("--cursor-my", `${smoothPos.current.y}px`);
      rafRef.current = requestAnimationFrame(animate);
    };

    const handleMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      lastMoveTime.current = Date.now();
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      root.style.removeProperty("--cursor-mx");
      root.style.removeProperty("--cursor-my");
    };
  }, []);

  return (
    /*
     * --cursor-scale is a plain CSS opacity variable:
     *   light mode → 1   (full intensity)
     *   dark  mode → 0.4 (reduced so the glow stays subtle on dark bg)
     * Using element opacity here (not inside rgb()) avoids browser quirks
     * with calc() inside color alpha channels.
     */
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity: "var(--cursor-scale, 1)" }}
      aria-hidden
    >
      <div
        ref={glowRef}
        className="absolute w-[1200px] h-[1200px] -left-[600px] -top-[600px]"
        style={{
          transform: `translate(var(--cursor-mx, 50vw), var(--cursor-my, 50vh))`,
          background: `
            radial-gradient(
              380px circle at 600px 600px,
              rgb(var(--cursor-glow-pink) / 0.15),
              transparent 55%
            ),
            radial-gradient(
              560px circle at 650px 560px,
              rgb(var(--cursor-glow-orange) / 0.11),
              transparent 60%
            )
          `,
        }}
      />
    </div>
  );
}
