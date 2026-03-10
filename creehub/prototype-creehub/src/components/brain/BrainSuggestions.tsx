import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BrainSuggestionsProps {
  suggestions: string[]
  onSelect: (suggestion: string) => void
  className?: string
}

export function BrainSuggestions({ suggestions, onSelect, className }: BrainSuggestionsProps) {
  if (suggestions.length === 0) return null

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {suggestions.map(s => (
        <Button
          key={s}
          variant="outline"
          size="sm"
          onClick={() => onSelect(s)}
          className="text-xs"
        >
          {s}
        </Button>
      ))}
    </div>
  )
}
