interface SectionHeadingProps {
  label?: string;     // small eyebrow label
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignClass} ${className}`}>
      {label && (
        <span className="text-xs font-mono uppercase tracking-widest text-accent font-medium">
          {label}
        </span>
      )}
      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-snug">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-base max-w-xl leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
