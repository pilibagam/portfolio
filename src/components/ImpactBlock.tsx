interface ImpactBlockProps {
  title?: string;
  points: string[];
}

export function ImpactBlock({ title = "Impact", points }: ImpactBlockProps) {
  if (!points || points.length === 0) return null;

  return (
    <section
      aria-labelledby="case-study-impact-heading"
      className="mt-10 mb-12 rounded-2xl bg-surface/80 border border-border/70 px-5 py-5 sm:px-6 sm:py-6"
    >
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <h2
          id="case-study-impact-heading"
          className="text-xs font-mono uppercase tracking-[0.18em] text-muted"
        >
          {title}
        </h2>
      </div>
      <ul className="space-y-2.5 text-sm text-foreground/90 max-w-[70ch]">
        {points.map((point, index) => (
          <li key={index} className="leading-relaxed">
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

