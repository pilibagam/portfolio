import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface KpiCardProps {
  title: string
  value: string | number
  description?: string
  icon?: LucideIcon
  className?: string
}

export function KpiCard({ title, value, description, icon: Icon, className }: KpiCardProps) {
  return (
    <Card className={cn(className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--muted-foreground)]">{title}</p>
            <p className="text-2xl font-bold text-[var(--foreground)] mt-1">{value}</p>
            {description && (
              <p className="text-xs text-[var(--muted-foreground)] mt-1">{description}</p>
            )}
          </div>
          {Icon && (
            <div
              className="rounded-lg p-2"
              style={{ backgroundColor: "color-mix(in srgb, var(--primary) 15%, transparent)" }}
            >
              <Icon className="h-5 w-5" style={{ color: "var(--primary)" }} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
