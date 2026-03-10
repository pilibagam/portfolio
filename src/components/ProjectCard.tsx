import Link from "next/link";
import Image from "next/image";
import { TagBadge } from "./TagBadge";
import type { ProjectMeta } from "@/types";

interface ProjectCardProps {
  project: ProjectMeta;
  variant?: "default" | "featured";
}

export function ProjectCard({ project, variant = "default" }: ProjectCardProps) {
  if (variant === "featured") {
    return (
      <Link
        href={`/work/${project.slug}`}
        className="group block surface-card overflow-hidden focus-visible:outline-none
                   focus-visible:ring-2 focus-visible:ring-accent transition-all duration-250 ease-out
                   hover:-translate-y-2 hover:scale-[1.02] hover:shadow-lg"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            className="object-cover transition-transform duration-250 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Year badge */}
          <div className="absolute top-3 right-3 px-2 py-1 bg-background/80 backdrop-blur-sm
                          rounded-lg text-xs font-mono text-muted border border-border/60">
            {project.year}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
          <h3 className="font-display text-xl font-medium text-foreground group-hover:text-accent
                         transition-colors duration-200 tracking-tight">
            {project.title}
          </h3>
          <p className="text-muted text-sm mt-1.5 leading-relaxed">{project.impact}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-muted">{project.role} · {project.clientOrCompany}</span>
            <span className="text-accent text-sm font-medium inline-flex items-center gap-1
                             group-hover:gap-2 transition-all duration-200">
              View case study
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Default compact list row
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex items-center gap-4 p-4 rounded-xl border border-transparent
                 hover:border-border hover:bg-surface/60 transition-all duration-200
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden bg-surface-2">
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview`}
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-foreground group-hover:text-accent transition-colors
                         truncate tracking-tight">
            {project.title}
          </h3>
          <span className="text-xs text-muted font-mono flex-shrink-0">{project.year}</span>
        </div>
        <p className="text-sm text-muted mt-0.5 truncate">{project.impact}</p>
        <div className="flex flex-wrap gap-1 mt-1.5">
          {project.tags.slice(0, 2).map((tag) => (
            <TagBadge key={tag} tag={tag} size="sm" />
          ))}
        </div>
      </div>

      {/* Arrow */}
      <svg
        className="flex-shrink-0 text-muted group-hover:text-accent group-hover:translate-x-0.5
                   transition-all duration-200"
        width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2"
      >
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </Link>
  );
}
