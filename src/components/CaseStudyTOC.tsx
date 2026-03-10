"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/mdx";

interface CaseStudyTOCProps {
  toc: TocEntry[];
}

export function CaseStudyTOC({ toc }: CaseStudyTOCProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-80px 0px -60% 0px",
        threshold: 0,
      }
    );

    const headings = toc.map(({ id }) => document.getElementById(id)).filter(Boolean);
    headings.forEach((el) => observer.observe(el!));

    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      // Respect prefers-reduced-motion
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-24 self-start hidden xl:block"
    >
      <p className="text-xs font-mono uppercase tracking-widest text-muted mb-4">
        Contents
      </p>
      <ol className="space-y-1">
        {toc.map((entry) => {
          const isActive = activeId === entry.id;
          const indent = entry.level === 3 ? "pl-3" : entry.level === 4 ? "pl-6" : "";

          return (
            <li key={entry.id} className={indent}>
              <a
                href={`#${entry.id}`}
                onClick={(e) => handleClick(e, entry.id)}
                className={`
                  block text-sm py-1 border-l-2 pl-3 transition-all duration-200
                  ${isActive
                    ? "border-accent text-foreground font-medium"
                    : "border-transparent text-muted hover:text-foreground hover:border-border"
                  }
                `}
              >
                {entry.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
