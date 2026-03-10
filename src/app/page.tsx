import Link from "next/link";
import { siteConfig } from "../../site.config";
import { getAllProjects, getAllArticles } from "@/lib/mdx";
import { BentoProjectCard } from "@/components/BentoProjectCard";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CapabilityCarousel } from "@/components/CapabilityCarousel";
import { DesignConstraints } from "@/components/DesignConstraints";
import { TypingPhrase } from "@/components/TypingPhrase";
import { HeroAmbientShapes } from "@/components/HeroAmbientShapes";
import { SectionReveal } from "@/components/SectionReveal";
import { PersonalDetails } from "@/components/PersonalDetails";
import { ScrollFlowers } from "@/components/ScrollFlowers";
import { HeroPortrait } from "@/components/HeroPortrait";

export default function HomePage() {
  const allProjects = getAllProjects();
  const allArticles = getAllArticles();

  const featuredProjects = siteConfig.featuredProjectSlugs
    .map((slug) => allProjects.find((p) => p.slug === slug))
    .filter(Boolean) as typeof allProjects;

  const featuredSlugs = siteConfig.featuredProjectSlugs as readonly string[];
  const otherProjects = allProjects.filter(
    (p) => !featuredSlugs.includes(p.slug)
  );

  const latestArticles = allArticles.slice(0, 3);

  // Bento layout: wide cards span 2 cols, default span 1. Arranged for visual balance.
  // Row 1: [CREE Hub - wide][TechCheck - default]
  // Row 2: [Breast Cancer - default][CREE Platform - wide]
  const bentoProjects = [
    { project: featuredProjects[0], size: "wide" as const },
    { project: featuredProjects[2], size: "default" as const },
    { project: featuredProjects[3], size: "default" as const },
    { project: featuredProjects[1], size: "wide" as const },
  ].filter(({ project }) => project);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      {/*
        Two-column: left text block (headline + CTAs), right portrait.
        items-end aligns portrait bottom with CTA baseline — editorial feel.
        Padding-only vertical positioning keeps height stable (no flex justify-center).
      */}
      <section className="relative overflow-x-clip overflow-y-visible pt-28 pb-24 sm:pt-36 sm:pb-32 min-h-[90vh]">
        <ScrollFlowers />
        <HeroAmbientShapes />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_320px]
            items-end gap-x-12 xl:gap-x-14 gap-y-14">

            {/* ── Left: headline + CTAs ──────────────────────────────────────── */}
            <div className="min-w-0">
              {/* Intro */}
              <p
                className="hero-fade-up font-display text-[1.125rem] sm:text-[1.25rem]
                  text-foreground/70 mb-6 tracking-wide"
                style={{ animationDelay: "40ms" }}
              >
                Hi, I&apos;m Pilar.
              </p>

              {/* Headline — slightly smaller font, more room for text */}
              <h1
                className="hero-fade-up font-display font-medium [letter-spacing:-0.5px] leading-[1.08]
                  text-[2.5rem] sm:text-[3rem] lg:text-[3.25rem] xl:text-[3.5rem]
                  text-foreground pb-2"
                style={{ animationDelay: "100ms" }}
              >
                <span className="block">I design digital products</span>
                <TypingPhrase />
              </h1>

              {/* CTAs — extra top margin to avoid overlap with headline */}
              <div
                className="hero-fade-up mt-12 flex flex-wrap gap-3"
                style={{ animationDelay: "220ms" }}
              >
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] bg-accent text-white
                    font-medium text-sm tracking-wide transition-all duration-200
                    hover:bg-[rgb(var(--color-pink-hover))] hover:-translate-y-0.5
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
                    min-h-[44px]"
                >
                  View Selected Work
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px]
                    border border-foreground/15 text-foreground/70 font-medium text-sm tracking-wide
                    hover:border-foreground/25 hover:text-foreground transition-all duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
                    min-h-[44px]"
                >
                  My Approach
                </Link>
              </div>
            </div>

            {/* ── Right: portrait — desktop only tilt + parallax ─────────────── */}
            <div
              className="hero-fade-up w-full max-w-[260px] mx-auto lg:mx-0 lg:max-w-none"
              style={{ animationDelay: "160ms" }}
            >
              <HeroPortrait />
            </div>
          </div>
        </div>

        {/* Scroll cue — anchored to hero bottom, purely decorative */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5
            text-foreground/30 pointer-events-none select-none"
          aria-hidden
        >
          <span className="text-[0.6rem] font-mono uppercase tracking-[0.18em]">scroll</span>
          <svg
            width="16" height="18" viewBox="0 0 16 18"
            fill="none" stroke="currentColor" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"
            className="scroll-arrow"
          >
            <line x1="8" y1="0" x2="8" y2="12" />
            <polyline points="3,7 8,13 13,7" />
          </svg>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Capabilities ─────────────────────────────────────────────────────── */}
      <SectionReveal>
        <CapabilityCarousel />
      </SectionReveal>

      {/* ── Work — Bento Grid ────────────────────────────────────────────────── */}
      <SectionReveal>
      <section className="py-24 sm:py-32 border-t border-border/60">
        <SectionHeading
          label="Selected Work"
          title="Case Studies"
          subtitle="A few projects I'm proud of — each one taught me something new."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {bentoProjects.map(({ project, size }) => (
            <BentoProjectCard key={project.slug} project={project} size={size} />
          ))}
        </div>

        {/* More work */}
        {otherProjects.length > 0 && (
          <div className="mt-14">
            <h3 className="text-sm font-mono uppercase tracking-widest text-muted mb-6">
              More Work
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherProjects.map((project) => (
                <BentoProjectCard key={project.slug} project={project} size="default" />
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/work"
            data-cursor-hover="text"
            className="inline-flex items-center gap-2 text-base text-accent hover:gap-3 transition-all
              duration-200 font-medium border-b border-accent/40 hover:border-accent pb-0.5"
          >
            See all work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
      </SectionReveal>

      {/* ── Design Constraints ───────────────────────────────────────────────── */}
      <SectionReveal>
        <DesignConstraints />
      </SectionReveal>

      {/* ── Latest Articles ───────────────────────────────────────────────────── */}
      {latestArticles.length > 0 && (
        <SectionReveal>
        <section className="py-24 sm:py-32 border-t border-border/60">
          <SectionHeading
            label="Writing"
            title="Latest Articles"
            subtitle="Thoughts on design, process, and the occasional tangent."
            className="mb-14"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {latestArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/articles"
              data-cursor-hover="text"
              className="inline-flex items-center gap-2 text-base text-accent hover:gap-3 transition-all
                duration-200 font-medium border-b border-accent/40 hover:border-accent pb-0.5"
            >
              Read all articles
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>
        </SectionReveal>
      )}

      {/* ── Closing CTA ───────────────────────────────────────────────────────── */}
      <SectionReveal>
      <section className="relative py-24 sm:py-32 border-t border-border/60 pb-32">
        <PersonalDetails variant="footer" />
        <div
          className="rounded-3xl bg-surface border border-border p-10 sm:p-16 text-center
            relative overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
        >
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-accent/10 blur-3xl
              pointer-events-none"
            aria-hidden
          />
          <div
            className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-accent-tertiary/10
              blur-3xl pointer-events-none"
            aria-hidden
          />

          <div className="relative">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-foreground">
              Let&apos;s make something good.
            </h2>
            <p className="mt-4 text-lg text-muted max-w-md mx-auto">
              Whether it&apos;s a full project or just an interesting conversation — I&apos;d love to hear from you.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-[10px] bg-accent text-white
                font-medium text-base hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
                min-h-[44px]"
            >
              Say hello →
            </a>
          </div>
        </div>
      </section>
      </SectionReveal>

      </div>
    </>
  );
}
