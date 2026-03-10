"use client";

import { siteConfig } from "../../site.config";

export function SkillsMarquee() {
  const content =
    siteConfig.marqueeSkills ??
    "UX Strategy • AI-enabled Products • Digital Ecosystems • Design Systems";

  return (
    <div
      className="h-[60px] border-y border-border/60 bg-surface/50 overflow-hidden flex items-center"
      aria-hidden
    >
      <div className="marquee-container flex items-center whitespace-nowrap min-w-max">
        <span className="text-sm text-muted font-medium tracking-wide px-8">{content}</span>
        <span className="text-sm text-muted font-medium tracking-wide px-8">{content}</span>
      </div>
    </div>
  );
}
