import { useState } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FilterBar } from "@/components/shared/FilterBar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LayoutGrid, List } from "lucide-react"
import type { AppData } from "@/data/types"

interface PortfolioProps {
  data: AppData
  onOpenProjectDetail: (id: string) => void
}

export function Portfolio({ data, onOpenProjectDetail }: PortfolioProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [typeFilter, setTypeFilter] = useState("All")
  const [yearFilter, setYearFilter] = useState("All")
  const [regionFilter, setRegionFilter] = useState("All")

  const regions = [...new Set(data.projects.map(p => p.region))]
  const years = [...new Set(data.projects.map(p => p.year).filter(Boolean))].sort((a, b) => (b ?? 0) - (a ?? 0))

  const filtered = data.projects.filter(p => {
    if (typeFilter !== "All" && !p.typeOfUse.includes(typeFilter)) return false
    if (yearFilter !== "All" && p.year?.toString() !== yearFilter) return false
    if (regionFilter !== "All" && p.region !== regionFilter) return false
    return true
  })

  const completedProjects = filtered.filter(p => p.phase === "Delivered")

  return (
    <div className="space-y-6">
      <PageHeader
        title="Project Portfolio"
        description="Public project gallery"
      />
      <FilterBar>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All types</SelectItem>
            <SelectItem value="Residential">Residential</SelectItem>
            <SelectItem value="Office">Office</SelectItem>
            <SelectItem value="Retail">Retail</SelectItem>
            <SelectItem value="Healthcare">Healthcare</SelectItem>
            <SelectItem value="Education">Education</SelectItem>
            <SelectItem value="Hospitality">Hospitality</SelectItem>
            <SelectItem value="Industrial">Industrial</SelectItem>
          </SelectContent>
        </Select>
        <Select value={yearFilter} onValueChange={setYearFilter}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All years</SelectItem>
            {years.map(y => (
              <SelectItem key={y} value={String(y)}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={regionFilter} onValueChange={setRegionFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All regions</SelectItem>
            {regions.map(r => (
              <SelectItem key={r} value={r}>{r}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-1 ml-auto">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded ${viewMode === "grid" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : ""}`}
            aria-label="Grid view"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`p-2 rounded ${viewMode === "list" ? "bg-[var(--primary)] text-[var(--primary-foreground)]" : ""}`}
            aria-label="List view"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </FilterBar>

      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {completedProjects.map(p => {
          const partner = data.companies.find(c => c.id === p.mainPartnerCompanyId)
          return (
            <Card
              key={p.id}
              className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onOpenProjectDetail(p.id)}
            >
              <div className="h-40 bg-gradient-to-br from-[var(--chart-5)]/30 to-[var(--primary)]/20" />
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold">{p.name}</h3>
                  <Badge variant={p.status === "Completed" ? "default" : "secondary"}>
                    {p.status}
                  </Badge>
                </div>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  {p.city}, {p.country} · {p.year}
                </p>
                <p className="text-sm text-[var(--muted-foreground)]">
                  {p.gfaTotal.toLocaleString()} m² · {partner?.name}
                </p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  <Badge variant="outline">CO₂ saved</Badge>
                  {partner?.certifications.slice(0, 1).map(c => (
                    <Badge key={c} variant="outline">{c}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
