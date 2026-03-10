import { useState, useRef, useEffect } from "react"
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps"
import { PageHeader } from "@/components/layout/PageHeader"
import { KpiCard } from "@/components/shared/KpiCard"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataTable } from "@/components/shared/DataTable"
import { SearchInput } from "@/components/shared/SearchInput"
import { FilterBar } from "@/components/shared/FilterBar"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Building2, MapPin } from "lucide-react"
import { getPartnerTypeDistribution } from "@/data/selectors"
import type { Company, Project } from "@/data/types"
import type { AppData } from "@/data/types"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

const PARTNER_COLORS: Record<string, string> = {
  "License Partner": "var(--chart-1)",
  "Product Partner": "var(--chart-2)",
  "Service Partner": "var(--chart-3)",
  "CREEator": "var(--chart-4)",
}

const PROJECT_COLOR = "var(--chart-5)"
const PROJECT_COMPLETED_COLOR = "var(--primary)"

/** Spread markers that share the same or very close coordinates so they don't stack. */
function jitterCoordinates<T>(
  items: T[],
  getCoord: (t: T) => [number, number]
): [number, number][] {
  const cellSize = 0.15
  const byCell = new Map<string, T[]>()
  for (const item of items) {
    const [lng, lat] = getCoord(item)
    const cell = `${Math.round(lat / cellSize) * cellSize},${Math.round(lng / cellSize) * cellSize}`
    if (!byCell.has(cell)) byCell.set(cell, [])
    byCell.get(cell)!.push(item)
  }
  const itemToIndex = new Map<T, number>()
  for (const group of byCell.values()) {
    group.forEach((item, i) => itemToIndex.set(item, i))
  }
  return items.map((item) => {
    const [lng, lat] = getCoord(item)
    const i = itemToIndex.get(item) ?? 0
    const row = Math.floor(i / 3)
    const col = i % 3
    const jitterLng = (col - 1) * 0.4
    const jitterLat = (row - 1) * 0.25
    return [lng + jitterLng, lat + jitterLat] as [number, number]
  })
}

interface NetworkProps {
  data: AppData
  onOpenBackgroundCheck: (company?: Company) => void
}

export function Network({ data, onOpenBackgroundCheck }: NetworkProps) {
  const [selectedMarker, setSelectedMarker] = useState<{
    type: "company" | "project"
    entity: Company | Project
  } | null>(null)
  const [search, setSearch] = useState("")
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [mapSize, setMapSize] = useState({ width: 800, height: 420 })

  useEffect(() => {
    const el = mapContainerRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0]?.contentRect ?? { width: 800, height: 420 }
      setMapSize({ width: Math.max(1, Math.floor(width)), height: Math.max(1, Math.floor(height)) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const mapCompanies = data.companies.slice(0, 50)
  const mapProjects = data.projects.slice(0, 40)
  const companyCoords = jitterCoordinates(mapCompanies, (c) => c.coordinates)
  const projectCoords = jitterCoordinates(mapProjects, (p) => p.coordinates)

  const partnerDist = getPartnerTypeDistribution(data.companies)
  const chartData = partnerDist.map(([name, count]) => ({ name, count }))
  const regionalData = Object.entries(
    data.projects.reduce<Record<string, { count: number; growth: number }>>((acc, p) => {
      const r = p.region || p.country
      if (!acc[r]) acc[r] = { count: 0, growth: 0 }
      acc[r].count++
      acc[r].growth += Math.floor(Math.random() * 5)
      return acc
    }, {})
  ).map(([region, d]) => ({ region, projects: d.count, growth: d.growth }))


  return (
    <div className="space-y-6">
      <PageHeader
        title="Network"
        description="Global partner and project map"
        actions={
          <Button size="sm" onClick={() => onOpenBackgroundCheck()}>
            New Background Check
          </Button>
        }
      />

      <Tabs defaultValue="map">
        <TabsList>
          <TabsTrigger value="map">Global Map</TabsTrigger>
          <TabsTrigger value="analytics">Network Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="map" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-w-0">
            <div className="lg:col-span-2 min-w-0 overflow-hidden">
              <Card className="overflow-hidden">
                <CardContent className="p-0 overflow-hidden">
                  <div ref={mapContainerRef} className="h-[420px] w-full min-w-0 overflow-hidden relative">
                    <ComposableMap
                      {...({
                        width: mapSize.width,
                        height: mapSize.height,
                        projection: "geoMercator",
                        projectionConfig: { scale: 130 },
                      } as React.ComponentProps<typeof ComposableMap>)}
                    >
                      <Geographies geography={geoUrl}>
                        {({ geographies }: { geographies: Array<{ rsmKey: string }> }) =>
                          geographies.map((geo: { rsmKey: string }) => (
                            <Geography
                              key={geo.rsmKey}
                              geography={geo}
                              fill="var(--muted)"
                              stroke="var(--border)"
                            />
                          ))
                        }
                      </Geographies>
                      {mapCompanies.map((c, i) => (
                        <Marker
                          key={c.id}
                          coordinates={companyCoords[i]}
                          onClick={() => setSelectedMarker({ type: "company", entity: c })}
                        >
                          <circle
                            r={5}
                            fill={PARTNER_COLORS[c.partnerType] ?? "var(--chart-1)"}
                            stroke="var(--background)"
                            strokeWidth={1.5}
                            style={{ cursor: "pointer" }}
                          />
                        </Marker>
                      ))}
                      {mapProjects.map((p, i) => (
                        <Marker
                          key={p.id}
                          coordinates={projectCoords[i]}
                          onClick={() => setSelectedMarker({ type: "project", entity: p })}
                        >
                          <rect
                            x={-4}
                            y={-4}
                            width={8}
                            height={8}
                            fill={p.phase === "Delivered" ? PROJECT_COMPLETED_COLOR : PROJECT_COLOR}
                            stroke="var(--background)"
                            strokeWidth={1.5}
                            style={{ cursor: "pointer" }}
                          />
                        </Marker>
                      ))}
                    </ComposableMap>
                  </div>
                </CardContent>
              </Card>
              <div className="px-4 pb-4 pt-1 border-t border-[var(--border)]">
                <p className="text-xs font-medium text-[var(--muted-foreground)] mb-2">Legend</p>
                <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-1)] border border-[var(--background)]" /> License Partner
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-2)] border border-[var(--background)]" /> Product Partner
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-3)] border border-[var(--background)]" /> Service Partner
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-4)] border border-[var(--background)]" /> CREEator
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-sm bg-[var(--chart-5)] border border-[var(--background)]" /> Project (active)
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-sm bg-[var(--primary)] border border-[var(--background)]" /> Project (completed)
                  </span>
                </div>
              </div>
            </div>
            <div className="min-w-0">
              {selectedMarker ? (
                <Card>
                  <CardContent className="p-4">
                    {selectedMarker.type === "company" ? (
                      <>
                        <h3 className="font-semibold">{(selectedMarker.entity as Company).name}</h3>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">
                          {(selectedMarker.entity as Company).partnerType} ·{" "}
                          {(selectedMarker.entity as Company).city}, {(selectedMarker.entity as Company).country}
                        </p>
                        <p className="text-sm mt-2">
                          Specialties: {(selectedMarker.entity as Company).specialties.join(", ")}
                        </p>
                        <p className="text-sm">
                          Projects: {data.projects.filter(p => p.mainPartnerCompanyId === (selectedMarker.entity as Company).id).length}
                        </p>
                        <Button
                          size="sm"
                          className="mt-4"
                          onClick={() => onOpenBackgroundCheck(selectedMarker.entity as Company)}
                        >
                          Run Background Check
                        </Button>
                      </>
                    ) : (
                      <>
                        <h3 className="font-semibold">{(selectedMarker.entity as Project).name}</h3>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">
                          {(selectedMarker.entity as Project).city}, {(selectedMarker.entity as Project).country}
                        </p>
                        <p className="text-sm mt-2">
                          Phase: {(selectedMarker.entity as Project).phase} · Status: {(selectedMarker.entity as Project).status}
                        </p>
                        <p className="text-sm">
                          GFA: {(selectedMarker.entity as Project).gfaTotal.toLocaleString()} m²
                        </p>
                      </>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-[var(--muted-foreground)]">
                      Click a marker on the map to view details.
                    </p>
                  </CardContent>
                </Card>
              )}
              <div className="mt-4 space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">License Partners</h4>
                  <ul className="space-y-1 text-sm max-h-24 overflow-auto">
                    {data.companies.filter(c => c.partnerType === "License Partner").slice(0, 5).map(c => (
                      <li key={c.id} className="cursor-pointer hover:underline" onClick={() => setSelectedMarker({ type: "company", entity: c })}>
                        {c.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Product & Service Partners</h4>
                  <ul className="space-y-1 text-sm max-h-24 overflow-auto">
                    {data.companies.filter(c => c.partnerType === "Product Partner" || c.partnerType === "Service Partner").slice(0, 5).map(c => (
                      <li key={c.id} className="cursor-pointer hover:underline" onClick={() => setSelectedMarker({ type: "company", entity: c })}>
                        {c.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Projects</h4>
                  <ul className="space-y-1 text-sm max-h-24 overflow-auto">
                    {data.projects.slice(0, 5).map(p => (
                      <li key={p.id} className="cursor-pointer hover:underline" onClick={() => setSelectedMarker({ type: "project", entity: p })}>
                        {p.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <FilterBar className="mt-4">
            <SearchInput placeholder="Search by name, country..." value={search} onChange={e => setSearch(e.target.value)} />
          </FilterBar>
        </TabsContent>
        <TabsContent value="analytics" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <KpiCard title="Total Partners" value={data.companies.length} icon={Building2} />
            <KpiCard title="Active Projects" value={data.projects.filter(p => p.status === "Active").length} icon={MapPin} />
            <KpiCard title="Countries" value={new Set(data.projects.map(p => p.country)).size} />
            <KpiCard title="Growth (YoY)" value="+12%" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Partner distribution</h3>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="var(--primary)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Partner types (Pie)</h3>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({ name }) => name ?? ""}
                      >
                        {chartData.map((_, i) => (
                          <Cell key={i} fill={Object.values(PARTNER_COLORS)[i % 4]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="mt-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Regional performance</h3>
              <DataTable
                columns={[
                  { id: "region", header: "Region", accessor: row => row.region },
                  { id: "projects", header: "Projects", accessor: row => row.projects },
                  { id: "growth", header: "Growth", accessor: row => `+${row.growth}%` },
                ]}
                data={regionalData}
                keyExtractor={row => row.region}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
