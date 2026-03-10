import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps"
import type { AppData } from "@/data/types"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
const PARTNER_COLORS: Record<string, string> = {
  "License Partner": "var(--chart-1)",
  "Product Partner": "var(--chart-2)",
  "Service Partner": "var(--chart-3)",
  "CREEator": "var(--chart-4)",
}
const PROJECT_ACTIVE = "var(--chart-5)"
const PROJECT_DONE = "var(--primary)"

interface HomeMapProps {
  companies: AppData["companies"]
  projects: AppData["projects"]
}

export function HomeMap({ companies, projects }: HomeMapProps) {
  return (
    <div className="h-[280px] w-full rounded-lg overflow-hidden bg-[var(--muted)]/30">
      <ComposableMap projection="geoMercator" projectionConfig={{ scale: 120 }}>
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
        {companies.slice(0, 35).map((c) => (
          <Marker key={c.id} coordinates={c.coordinates}>
            <circle
              r={5}
              fill={PARTNER_COLORS[c.partnerType] ?? PARTNER_COLORS["License Partner"]}
              stroke="var(--foreground)"
              strokeWidth={0.5}
            />
          </Marker>
        ))}
        {projects.slice(0, 25).map((p) => (
          <Marker key={p.id} coordinates={p.coordinates}>
            <rect
              x={-4}
              y={-4}
              width={8}
              height={8}
              fill={p.phase === "Delivered" ? PROJECT_DONE : PROJECT_ACTIVE}
              stroke="var(--foreground)"
              strokeWidth={0.5}
            />
          </Marker>
        ))}
      </ComposableMap>
    </div>
  )
}
