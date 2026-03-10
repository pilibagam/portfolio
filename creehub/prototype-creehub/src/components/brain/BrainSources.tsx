import { cn } from "@/lib/utils"

interface Source {
  id: string
  title: string
  relevance: number
}

interface BrainSourcesProps {
  sources: Source[]
  className?: string
}

export function BrainSources({ sources, className }: BrainSourcesProps) {
  if (sources.length === 0) return null

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs font-medium text-[var(--muted-foreground)]">Sources</p>
      <ul className="space-y-1 text-sm">
        {sources.map(s => (
          <li key={s.id}>
            <a href="#" className="text-[var(--primary)] hover:underline">
              {s.title}
            </a>
            <span className="text-[var(--muted-foreground)] ml-1">({s.relevance}%)</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
