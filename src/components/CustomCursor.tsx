"use client";

import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "interactive" | "text";

/**
 * Organic custom cursor. Disabled on touch devices and screens < 900px.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const smoothPos = useRef({ x: -100, y: -100 });
  const targetPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 899px)");
    if (mq.matches) return;
    if ("ontouchstart" in window) return;

    setEnabled(true);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const cleanup = () => {
      document.body.style.cursor = "";
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };

    const handleResize = () => {
      if (window.matchMedia("(max-width: 899px)").matches) {
        setEnabled(false);
        cleanup();
      }
    };

    mq.addEventListener("change", handleResize);

    const updateCursor = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement;
      const textLink = target.closest('[data-cursor-hover="text"]');
      const interactive = target.closest("a, button, [role='button'], [data-cursor-hover='interactive']");

      if (textLink) {
        setState("text");
      } else if (interactive) {
        setState("interactive");
      } else {
        setState("default");
      }
    };

    const handleLeave = () => setVisible(false);

    const animate = () => {
      smoothPos.current.x = lerp(smoothPos.current.x, targetPos.current.x, 0.15);
      smoothPos.current.y = lerp(smoothPos.current.y, targetPos.current.y, 0.15);
      setPos({ x: smoothPos.current.x, y: smoothPos.current.y });
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", updateCursor);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", updateCursor);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      mq.removeEventListener("change", handleResize);
      cleanup();
    };
  }, []);

  if (!enabled) return null;

  const isInteractive = state === "interactive";
  const isText = state === "text";

  const scale = isText ? "scaleX(1.6) scaleY(1.1)" : isInteractive ? "scale(1.4)" : "scale(1)";
  const opacity = isInteractive ? 0.7 : 0.9;

  return (
    <div
      className="pointer-events-none fixed z-[9999] mix-blend-normal"
      aria-hidden
      style={{
        left: 0,
        top: 0,
        transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`,
        opacity: visible ? 1 : 0,
        transition: "opacity 150ms ease-out",
      }}
    >
      <div
        className="origin-center transition-all duration-150 ease-out flex items-center justify-center"
        style={{
          width: 40,
          height: 40,
          transform: scale,
        }}
      >
        {/* Diffused radial gradient — soft falloff, no harsh edges */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(
              circle at center,
              rgba(217, 123, 139, ${0.35 * opacity}) 0%,
              rgba(232, 168, 124, ${0.2 * opacity}) 35%,
              transparent 70%
            )`,
            boxShadow: `0 0 24px rgba(217, 123, 139, ${0.15 * opacity})`,
          }}
        />
        {/* Center dot */}
        <div
          className="relative w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{
            background: `radial-gradient(
              circle at center,
              rgba(217, 123, 139, ${0.9 * opacity}),
              rgba(232, 168, 124, ${0.7 * opacity})
            )`,
          }}
        />
      </div>
    </div>
  );
}
