import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatBadgeProps {
  label: string
  value: string | number
  variant?: "default" | "secondary" | "outline" | "chart1" | "chart2" | "chart3" | "chart4" | "chart5"
  className?: string
}

export function StatBadge({ label, value, variant = "secondary", className }: StatBadgeProps) {
  return (
    <Badge variant={variant} className={cn("", className)}>
      <span className="font-normal">{label}:</span>{" "}
      <span className="font-semibold">{value}</span>
    </Badge>
  )
}
