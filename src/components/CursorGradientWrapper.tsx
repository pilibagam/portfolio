"use client";

import { usePathname } from "next/navigation";
import { CursorGradient } from "./CursorGradient";

export function CursorGradientWrapper() {
  const pathname = usePathname() ?? "";

  // Hide ambient cursor glow on case study and article pages
  if (pathname.startsWith("/work/") || pathname.startsWith("/articles")) {
    return null;
  }

  return <CursorGradient />;
}

