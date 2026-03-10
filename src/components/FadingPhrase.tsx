"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "that help people make better decisions",
  "that survive real-world constraints",
  "that respect how teams actually work",
  "that connect strategy with everyday tools",
  "that use AI with intention, not hype",
  "that turn messy systems into something manageable",
  "that are built with engineering, not against it",
  "that balance structure and creativity",
  "that still care about the details",
];

const DISPLAY_MS = 2800; // how long each phrase is fully visible
const FADE_MS    = 500;  // fade-out + fade-in duration each

export function FadingPhrase() {
  const [index, setIndex]     = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let swapTimer: ReturnType<typeof setTimeout>;

    const fadeTimer = setTimeout(() => {
      setVisible(false);
      swapTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % PHRASES.length);
        setVisible(true);
      }, FADE_MS);
    }, DISPLAY_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(swapTimer);
    };
  }, [index]); // re-schedules automatically after each phrase change

  return (
    <span
      className="block text-foreground/60"
      style={{
        /*
         * Reserve 2 lines at the inherited headline font-size (line-height 1.1)
         * so layout never shifts regardless of whether a phrase wraps or not.
         * paddingBottom gives descenders (g, y, j) full room to render.
         */
        minHeight: "2.2em",
        lineHeight: 1.1,
        paddingBottom: "0.2em",
        opacity: visible ? 1 : 0,
        transition: `opacity ${FADE_MS}ms ease-in-out`,
      }}
    >
      {PHRASES[index]}
    </span>
  );
}
