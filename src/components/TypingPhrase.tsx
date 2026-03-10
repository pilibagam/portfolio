"use client";

import { useEffect, useRef, useState } from "react";

const PHRASES = [
  "that help people decide better",
  "that survive real-world constraints",
  "that respect how teams work",
  "that connect strategy to daily work",
  "that use AI with intention",
  "that turn complexity into clarity",
  "that align design and engineering",
  "that balance structure and craft",
  "that still care about the details",
];

const TYPING_SPEED   = 42;  // ms per character typed
const DELETING_SPEED = 24;  // ms per character deleted
const PAUSE_AFTER    = 1800; // ms to hold completed phrase
const PAUSE_BEFORE   = 300;  // ms to wait before next phrase starts

type Phase = "typing" | "pausing" | "deleting" | "waiting";

export function TypingPhrase() {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const state = useRef<{
    phraseIdx: number;
    charIdx: number;
    phase: Phase;
  }>({ phraseIdx: 0, charIdx: 0, phase: "typing" });

  const timer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blink  = useRef<ReturnType<typeof setInterval> | null>(null);

  // Blinking cursor — independent of typing loop
  useEffect(() => {
    blink.current = setInterval(() => setShowCursor((v) => !v), 530);
    return () => { if (blink.current) clearInterval(blink.current); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Show first phrase statically
      setDisplayed(PHRASES[0]);
      setShowCursor(false);
      return;
    }

    function tick() {
      const s = state.current;
      const phrase = PHRASES[s.phraseIdx];

      if (s.phase === "typing") {
        s.charIdx += 1;
        setDisplayed(phrase.slice(0, s.charIdx));

        if (s.charIdx >= phrase.length) {
          s.phase = "pausing";
          timer.current = setTimeout(tick, PAUSE_AFTER);
        } else {
          timer.current = setTimeout(tick, TYPING_SPEED);
        }
      } else if (s.phase === "pausing") {
        s.phase = "deleting";
        timer.current = setTimeout(tick, DELETING_SPEED);
      } else if (s.phase === "deleting") {
        s.charIdx -= 1;
        setDisplayed(phrase.slice(0, s.charIdx));

        if (s.charIdx <= 0) {
          s.phraseIdx = (s.phraseIdx + 1) % PHRASES.length;
          s.phase = "waiting";
          timer.current = setTimeout(tick, PAUSE_BEFORE);
        } else {
          timer.current = setTimeout(tick, DELETING_SPEED);
        }
      } else {
        // waiting → start typing next phrase
        s.charIdx = 0;
        s.phase = "typing";
        timer.current = setTimeout(tick, TYPING_SPEED);
      }
    }

    timer.current = setTimeout(tick, 600); // initial delay before first char
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  return (
    /*
     * min-h reserves exactly 2 lines at the parent's line-height (1.15em each).
     * pb-[0.25em] gives descenders (g, y, j, p) room to render without clipping.
     * No overflow-hidden — the min-height alone is enough for layout stability.
     */
    <span
      className="block text-foreground/65"
      style={{
        lineHeight: 1.1,
        /* Fixed height = 2 lines (2 × 1.1em) + room for descenders (g, j, y, p).
           overflow:visible lets descenders paint below without pushing the CTAs. */
        height: "2.5em",
        overflow: "visible",
      }}
    >
      {displayed}
      <span
        className="inline-block w-[2px] h-[0.85em] ml-[2px] align-middle
          bg-foreground/40 rounded-[1px]"
        style={{
          opacity: showCursor ? 1 : 0,
          transition: "opacity 80ms ease",
        }}
        aria-hidden
      />
    </span>
  );
}
