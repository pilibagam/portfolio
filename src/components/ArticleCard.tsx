import Link from "next/link";
import { format } from "date-fns";
import { TagBadge } from "./TagBadge";
import type { ArticleMeta } from "@/types";

interface ArticleCardProps {
  article: ArticleMeta;
  variant?: "default" | "compact";
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  const formattedDate = format(new Date(article.date), "MMM d, yyyy");
  const isExternal = !!article.canonicalUrl;

  const href = isExternal ? article.canonicalUrl! : `/articles/${article.slug}`;
  const target = isExternal ? "_blank" : undefined;
  const rel = isExternal ? "noopener noreferrer" : undefined;

  if (variant === "compact") {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className="group flex items-start gap-4 p-4 rounded-xl border border-transparent
                   hover:border-border hover:bg-surface/60 transition-all duration-200
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs text-muted mb-1.5">
            <span className="font-mono">{formattedDate}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
            {isExternal && (
              <>
                <span>·</span>
                <span className="text-accent">External ↗</span>
              </>
            )}
          </div>
          <h3 className="font-medium text-foreground group-hover:text-accent transition-colors tracking-tight">
            {article.title}
          </h3>
          <p className="text-sm text-muted mt-1 line-clamp-2">{article.summary}</p>
        </div>
      </a>
    );
  }

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group block surface-card p-6 focus-visible:outline-none
                 focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="flex items-center gap-2 text-xs text-muted mb-3">
        <time dateTime={article.date} className="font-mono">{formattedDate}</time>
        <span>·</span>
        <span>{article.readingTime}</span>
        {isExternal && (
          <>
            <span>·</span>
            <span className="text-accent font-medium">External ↗</span>
          </>
        )}
      </div>

      <h3 className="font-display text-lg font-medium text-foreground group-hover:text-accent
                     transition-colors duration-200 tracking-tight leading-snug">
        {article.title}
      </h3>
      <p className="text-muted text-sm mt-2 leading-relaxed line-clamp-3">{article.summary}</p>

      <div className="flex flex-wrap gap-1.5 mt-4">
        {article.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} variant="outline" />
        ))}
      </div>
    </a>
  );
}
