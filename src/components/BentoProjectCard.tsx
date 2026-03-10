import Link from "next/link";
import Image from "next/image";
import { TagBadge } from "./TagBadge";
import type { ProjectMeta } from "@/types";

interface BentoProjectCardProps {
  project: ProjectMeta;
  size?: "wide" | "default";
}

const sizeClasses = {
  wide: "md:col-span-2",
  default: "md:col-span-1",
};

const imageHeights = {
  wide: "h-[260px] sm:h-[300px]",
  default: "h-[180px] sm:h-[200px]",
};

export function BentoProjectCard({ project, size = "default" }: BentoProjectCardProps) {
  const isWide = size === "wide";

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group block rounded-2xl overflow-hidden bg-surface border border-border
        transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-accent focus-visible:ring-offset-2
        shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_30px_rgba(0,0,0,0.06)]
        hover:-translate-y-[6px]
        hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_30px_rgba(0,0,0,0.06),0_0_20px_rgb(var(--color-pink)/0.15)]
        ${sizeClasses[size]}`}
    >
      {/* Card structure: Image container → Content container. No padding around image. */}
      <div className="flex flex-col">
        {/* Image container — fixed height, fills width, clips cleanly */}
        <div
          className={`relative w-full overflow-hidden rounded-t-2xl bg-surface ${imageHeights[size]}`}
        >
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            className="object-cover block"
            sizes={isWide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
          />
          <div
            className="absolute top-3 right-3 px-2 py-1 bg-background/90 backdrop-blur-sm
              rounded-lg text-xs font-mono text-muted border border-border/60"
          >
            {project.year}
          </div>
        </div>

        {/* Content — consistent padding, no stretch */}
        <div className="flex flex-col gap-3 p-5 sm:p-6">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, isWide ? 3 : 2).map((tag) => (
              <TagBadge key={tag} tag={tag} size={isWide ? undefined : "sm"} />
            ))}
          </div>
          <h3
            className={`font-display font-medium text-foreground group-hover:text-accent
              transition-colors duration-200 tracking-tight
              ${isWide ? "text-xl" : "text-base"}`}
          >
            {project.title}
          </h3>
          <p className="text-muted text-sm leading-relaxed line-clamp-2">
            {project.impact}
          </p>
          <span
            className="inline-flex items-center gap-1 text-accent text-sm font-medium
              group-hover:gap-2 transition-all duration-200"
          >
            View case study
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
