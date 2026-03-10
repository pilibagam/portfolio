interface TagBadgeProps {
  tag: string;
  variant?: "default" | "accent" | "outline";
  size?: "sm" | "md";
}

const tagColors: Record<string, string> = {
  "Design Systems": "bg-accent/10 text-accent border-accent/20",
  Product: "bg-accent-secondary/10 text-accent-secondary border-accent-secondary/20",
  Research: "bg-accent-tertiary/10 text-accent-tertiary border-accent-tertiary/20",
  Dev: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

export function TagBadge({ tag, variant = "default", size = "sm" }: TagBadgeProps) {
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";
  const colorClass =
    variant === "accent"
      ? "bg-accent/10 text-accent border-accent/20"
      : variant === "outline"
      ? "bg-transparent text-muted border-border"
      : tagColors[tag] ?? "bg-surface-2 text-muted border-border";

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium
                  ${sizeClass} ${colorClass} transition-colors duration-150`}
    >
      {tag}
    </span>
  );
}
