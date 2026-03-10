interface CalloutProps {
  type?: "insight" | "constraint" | "tradeoff" | "changed" | "warning" | "note";
  title?: string;
  children: React.ReactNode;
}

const calloutConfig = {
  insight: {
    icon: "💡",
    label: "Key Insight",
    bg: "bg-accent/10",
    border: "border-accent/25",
    text: "text-accent",
  },
  constraint: {
    icon: "🔒",
    label: "Constraint",
    bg: "bg-accent-secondary/10",
    border: "border-accent-secondary/25",
    text: "text-accent-secondary",
  },
  tradeoff: {
    icon: "⚖️",
    label: "Tradeoff",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-600 dark:text-amber-400",
  },
  changed: {
    icon: "🔄",
    label: "What Changed",
    bg: "bg-accent-tertiary/10",
    border: "border-accent-tertiary/25",
    text: "text-accent-tertiary",
  },
  warning: {
    icon: "⚠️",
    label: "Note",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-600 dark:text-amber-400",
  },
  note: {
    icon: "📌",
    label: "Note",
    bg: "bg-surface-2",
    border: "border-border",
    text: "text-muted",
  },
};

export function Callout({ type = "note", title, children }: CalloutProps) {
  const config = calloutConfig[type];

  return (
    <div
      className={`rounded-2xl border p-5 my-6 ${config.bg} ${config.border}`}
      role="note"
    >
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0 mt-0.5" aria-hidden>
          {config.icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold uppercase tracking-wide mb-1 ${config.text}`}>
            {title ?? config.label}
          </p>
          <div className="text-sm text-foreground/80 leading-relaxed [&>p]:mb-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
