import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ThumbsUp, ThumbsDown, Copy } from "lucide-react"

interface BrainMessageProps {
  role: "user" | "assistant"
  content: string
  sources?: { id: string; title: string; relevance: number }[]
  relatedContent?: { type: string; id: string; title: string }[]
}

export function BrainMessage({ role, content, sources, relatedContent }: BrainMessageProps) {
  const isUser = role === "user"

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-lg p-4",
        isUser ? "bg-[var(--muted)]" : "bg-[var(--card)] border border-[var(--border)]"
      )}
    >
      <p className="text-sm text-[var(--foreground)] whitespace-pre-wrap">{content}</p>
      {!isUser && (sources?.length ?? 0) > 0 && (
        <div className="mt-2">
          <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1">Sources</p>
          <ul className="space-y-1 text-xs">
            {sources!.map(s => (
              <li key={s.id}>
                <a href="#" className="text-[var(--primary)] hover:underline">
                  {s.title}
                </a>
                <span className="text-[var(--muted-foreground)] ml-1">({s.relevance}%)</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!isUser && (relatedContent?.length ?? 0) > 0 && (
        <div className="mt-2">
          <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1">Related</p>
          <div className="flex flex-wrap gap-1">
            {relatedContent!.map(r => (
              <span
                key={r.id}
                className="inline-flex items-center rounded bg-[var(--muted)] px-2 py-0.5 text-xs"
              >
                {r.title}
              </span>
            ))}
          </div>
        </div>
      )}
      {!isUser && (
        <div className="flex gap-2 mt-2">
          <Button variant="ghost" size="icon-sm" aria-label="Thumbs up">
            <ThumbsUp className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Thumbs down">
            <ThumbsDown className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Copy">
            <Copy className="h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  )
}
