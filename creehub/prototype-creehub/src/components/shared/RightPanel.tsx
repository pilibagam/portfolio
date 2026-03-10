import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface RightPanelProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function RightPanel({ open, onClose, title, children }: RightPanelProps) {
  if (!open) return null

  return (
    <div
      className={cn(
        "flex w-[400px] shrink-0 flex-col border-l border-[var(--border)] bg-[var(--card)] shadow-lg",
        "animate-in slide-in-from-right duration-200"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
        <h2 className="font-semibold text-[var(--foreground)]">{title}</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close panel"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-auto p-4">
        {children}
      </div>
    </div>
  )
}
