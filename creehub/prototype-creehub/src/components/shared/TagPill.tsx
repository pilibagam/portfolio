import { cn } from "@/lib/utils"

interface TagPillProps {
  label: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

export function TagPill({ label, selected, onClick, className }: TagPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        selected
          ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
          : "bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--muted)]/80",
        className
      )}
    >
      {label}
    </button>
  )
}
