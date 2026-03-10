import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

import { getAllProjects, getProjectBySlug, extractToc } from "@/lib/mdx";
import { CaseStudyTOC } from "@/components/CaseStudyTOC";
import { TagBadge } from "@/components/TagBadge";
import { mdxComponents } from "@/components/MDXComponents";
import { ImpactBlock } from "@/components/ImpactBlock";
import { siteConfig } from "../../../../site.config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getProjectBySlug(slug);
  if (!result) return {};
  const { meta } = result;
  return {
    title: meta.title,
    description: meta.seoDescription,
    openGraph: {
      title: meta.title,
      description: meta.seoDescription,
      images: [{ url: meta.thumbnail }],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const result = getProjectBySlug(slug);
  if (!result) notFound();

  const { meta, content } = result;
  const toc = extractToc(content);

  // Find next project
  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === meta.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mdxOptions: any = {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]],
    },
  };

  return (
    <article>
      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Back link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground
                     transition-colors duration-200 mb-8 group"
        >
          <svg
            className="group-hover:-translate-x-0.5 transition-transform"
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2"
          >
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to work
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {meta.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
        </div>

        {/* Title */}
        <h1
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight
                     text-foreground leading-tight max-w-3xl"
        >
          {meta.title}
        </h1>

        {/* Optional eyebrow above subtitle */}
        {meta.contextLabel && (
          <p className="mt-4 text-[11px] font-mono uppercase tracking-[0.2em] text-muted/80">
            {meta.contextLabel}
          </p>
        )}

        {/* Subtitle / impact line */}
        <p
          className="mt-3 text-lg sm:text-xl text-muted/90 max-w-2xl leading-relaxed sm:leading-relaxed"
        >
          {meta.impact}
        </p>

        {/* Metadata block */}
        <div
          className="mt-10 max-w-3xl rounded-2xl bg-surface border border-border/80 px-5 py-5
                     sm:px-6 sm:py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4"
        >
          {/* Row 1 */}
          <MetaItem label="Role" value={meta.role} />
          <MetaItem label="Company" value={meta.clientOrCompany} />

          {/* Row 2 — combined timeline + year */}
          <MetaItem
            label="Timeline"
            value={meta.timeline}
            className="sm:col-span-2"
          />

          {/* Optional team, full width below if present */}
          {meta.team && (
            <MetaItem
              label="Team"
              value={meta.team}
              className="sm:col-span-2"
            />
          )}

          {/* Row 3 — tools full width */}
          {meta.tools && meta.tools.length > 0 && (
            <div className="sm:col-span-2 pt-1">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted/80 mb-2">
                Tools
              </p>
              <div className="flex flex-wrap gap-1.5">
                {meta.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 text-[11px] rounded-full bg-surface-2
                               border border-border/70 text-muted/90 font-mono"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Optional structured impact block (if provided in frontmatter) */}
        {meta.impactPoints && meta.impactPoints.length > 0 && (
          <ImpactBlock points={meta.impactPoints} />
        )}
      </div>

      {/* Thumbnail / hero visual */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-16">
        {meta.heroLabel && (
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted/80 mb-3">
            {meta.heroLabel}
          </p>
        )}
        <div
          className="group relative w-full aspect-[16/7] rounded-3xl overflow-hidden border border-border
                     bg-surface-2"
        >
          <Image
            src={meta.thumbnail}
            alt={`${meta.title} hero image`}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            priority
            sizes="(max-width: 1280px) 100vw, 1152px"
          />
        </div>
      </div>

      {/* ── Content + TOC ─────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-[minmax(0,1.1fr)_220px] xl:gap-16">
          {/* MDX content */}
          <div className="min-w-0 max-w-[72ch]">
            <MDXRemote
              source={content}
              components={mdxComponents}
              options={mdxOptions}
            />
          </div>

          {/* TOC sidebar */}
          <aside>
            <CaseStudyTOC toc={toc} />
          </aside>
        </div>
      </div>

      {/* ── Next Project ──────────────────────────────────────────────────────── */}
      {nextProject && nextProject.slug !== meta.slug && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pb-20">
          <div className="border-t border-border/60 pt-10">
            <p className="text-xs font-mono uppercase tracking-widest text-muted mb-4">
              Next case study
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group inline-flex items-start gap-4 hover:gap-5 transition-all duration-300"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-border bg-surface-2 flex-shrink-0">
                <Image
                  src={nextProject.thumbnail}
                  alt={nextProject.title}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-medium text-foreground group-hover:text-accent
                               transition-colors tracking-tight">
                  {nextProject.title}
                </h3>
                <p className="text-muted text-sm mt-1">{nextProject.impact}</p>
              </div>
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}

function MetaItem({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-xs font-mono uppercase tracking-widest text-muted mb-1">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
