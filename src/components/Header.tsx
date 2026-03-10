"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { siteConfig } from "../../site.config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

const SCROLL_THRESHOLD = 60;  // px scrolled before hide/show logic kicks in
const SCROLL_UP_THRESHOLD = 8; // min px moved to count as "scrolling up"

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [highlightStyle, setHighlightStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SCROLL_THRESHOLD);

      if (y < SCROLL_THRESHOLD) {
        setVisible(true);
      } else if (y > lastScrollY.current && y - lastScrollY.current > SCROLL_UP_THRESHOLD) {
        setVisible(false); // scrolling down
      } else if (y < lastScrollY.current && lastScrollY.current - y > SCROLL_UP_THRESHOLD) {
        setVisible(true); // scrolling up
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate the pill highlight under the active nav item
  useEffect(() => {
    const updateHighlight = () => {
      const navEl = navRef.current;
      if (!navEl) return;

      const active = navLinks.find((link) => isActive(link.href));
      if (!active) {
        setHighlightStyle((prev) => ({ ...prev, opacity: 0 }));
        return;
      }

      const el = linkRefs.current[active.href];
      if (!el) return;

      const navRect = navEl.getBoundingClientRect();
      const rect = el.getBoundingClientRect();

      setHighlightStyle({
        left: rect.left - navRect.left,
        width: rect.width,
        opacity: 1,
      });
    };

    updateHighlight();
    window.addEventListener("resize", updateHighlight);
    return () => window.removeEventListener("resize", updateHighlight);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-transform duration-300 ease-out
        ${visible ? "translate-y-0" : "-translate-y-full pointer-events-none"}
        ${scrolled ? "bg-background/90 backdrop-blur-md shadow-[0_1px_0_rgba(var(--color-border),0.5)]" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* Logo / name — left anchor */}
          <Link
            href="/"
            className="font-sans text-sm text-foreground/55 hover:text-foreground
              transition-colors duration-200 shrink-0 tracking-wide"
            aria-label="Home"
          >
            {siteConfig.name}
          </Link>

          {/* Centered pill nav — desktop */}
          <nav
            ref={navRef}
            className="relative hidden md:flex items-center gap-0.5 px-2 py-1.5
              bg-surface/80 border border-border/50 rounded-full backdrop-blur-md
              shadow-[0_1px_8px_rgba(0,0,0,0.04)]"
            aria-label="Main navigation"
          >
            {/* Sliding highlight */}
            <div
              aria-hidden
              className="absolute top-1 bottom-1 rounded-full bg-background shadow-sm transition-all duration-250 ease-out"
              style={{
                left: `${highlightStyle.left}px`,
                width: `${highlightStyle.width}px`,
                opacity: highlightStyle.opacity,
              }}
            />
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el;
                }}
                className={`relative px-5 py-1.5 rounded-full text-sm transition-colors duration-200
                  ${isActive(link.href) ? "text-foreground font-medium" : "text-muted hover:text-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right — social icons + separator + theme toggle */}
          <div className="hidden md:flex items-center gap-3.5">
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/40 hover:text-foreground transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-foreground/40 hover:text-foreground transition-colors duration-200"
              aria-label="Email"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <div className="w-px h-4 bg-border/60" />
            <ThemeToggle />
          </div>

          {/* Mobile: theme + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-9 h-9 rounded-xl bg-surface border border-border flex flex-col items-center
                justify-center gap-1.5 text-muted hover:text-foreground hover:border-accent/50
                transition-all duration-200"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className={`block w-4 h-0.5 bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-4 h-0.5 bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-4 h-0.5 bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border/40 py-3">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${
                      isActive(link.href)
                        ? "text-foreground bg-surface"
                        : "text-muted hover:text-foreground hover:bg-surface/60"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 px-3 pt-3 mt-1 border-t border-border/40 text-sm text-muted">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-foreground transition-colors"
                >
                  Email
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
