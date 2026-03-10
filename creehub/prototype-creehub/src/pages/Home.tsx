import { KpiCard } from "@/components/shared/KpiCard"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  PenLine,
  FolderPlus,
  GraduationCap,
  Lightbulb,
  BarChart3,
  MapPin,
  Building2,
  Sparkles,
} from "lucide-react"
import { getNetworkKpis } from "@/data/selectors"
import type { AppData } from "@/data/types"
import { HomeMap } from "@/components/home/HomeMap"

interface HomeProps {
  data: AppData
  onNavigate: (route: string) => void
  onOpenCreateProject: () => void
  onOpenProjectDetail: (id: string) => void
  onBrainAsk: (message: string) => void
}

export function Home({
  data,
  onNavigate,
  onOpenCreateProject,
  onOpenProjectDetail,
  onBrainAsk,
}: HomeProps) {
  const networkKpis = getNetworkKpis(data)
  const recentProjects = data.projects
    .filter((p) => p.status === "Active")
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3)

  const phaseProgress = (phase: string) => {
    const order = ["Initial Contact", "Tender", "Planning", "Design", "Construction", "Delivered"]
    const idx = order.indexOf(phase)
    return idx >= 0 ? Math.round(((idx + 1) / order.length) * 100) : 0
  }

  return (
    <div className="space-y-8 w-full">
      {/* Welcome + BrAIn */}
      <section className="rounded-xl border border-[var(--border)] bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent)]/10 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">Welcome to CREE Hub</h2>
        <p className="text-[var(--muted-foreground)] mb-6">
          Ready to build the future of construction?
        </p>
        <div className="mt-8 w-full rounded-lg border border-[var(--border)] bg-[var(--background)]/80 p-4 flex gap-3 items-center">
          <Input
            placeholder="Ask CREE BrAIn anything..."
            className="flex-1 min-w-0 h-11"
            onKeyDown={(e) => {
              if (e.key === "Enter") onBrainAsk((e.target as HTMLInputElement).value)
            }}
          />
          <Button
            className="shrink-0 h-11 px-5"
            onClick={() => onBrainAsk("Summarize my active projects")}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Ask
          </Button>
        </div>
      </section>

      {/* Hero action cards */}
      <section>
        <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4">Get started</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            className="cursor-pointer hover:shadow-md hover:border-[var(--primary)]/40 transition-all border-2"
            onClick={() => onNavigate("configurator")}
          >
            <CardContent className="p-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "color-mix(in srgb, var(--primary) 18%, transparent)" }}
              >
                <PenLine className="h-6 w-6" style={{ color: "var(--primary)" }} />
              </div>
              <h4 className="font-semibold text-[var(--foreground)] text-lg">Draw New Building</h4>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Start a new design in the CREE Building Configurator.
              </p>
            </CardContent>
          </Card>
          <Card
            className="cursor-pointer hover:shadow-md hover:border-[var(--primary)]/40 transition-all border-2"
            onClick={onOpenCreateProject}
          >
            <CardContent className="p-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "color-mix(in srgb, var(--primary) 18%, transparent)" }}
              >
                <FolderPlus className="h-6 w-6" style={{ color: "var(--primary)" }} />
              </div>
              <h4 className="font-semibold text-[var(--foreground)] text-lg">Create New Project</h4>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Add a new entry to the Project List.
              </p>
            </CardContent>
          </Card>
          <Card
            className="cursor-pointer hover:shadow-md hover:border-[var(--primary)]/40 transition-all border-2"
            onClick={() => onNavigate("knowledge")}
          >
            <CardContent className="p-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "color-mix(in srgb, var(--primary) 18%, transparent)" }}
              >
                <GraduationCap className="h-6 w-6" style={{ color: "var(--primary)" }} />
              </div>
              <h4 className="font-semibold text-[var(--foreground)] text-lg">Learn in the CREE Library</h4>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Access our knowledge base collection.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What's new */}
      <section className="rounded-xl border border-[var(--border)] p-6 sm:p-8 bg-[var(--primary)]/5">
        <div className="flex gap-4">
          <div
            className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "color-mix(in srgb, var(--primary) 20%, transparent)" }}
          >
            <Lightbulb className="h-5 w-5" style={{ color: "var(--primary)" }} />
          </div>
          <div>
            <h3 className="font-semibold text-[var(--foreground)] text-lg">What&apos;s new in the CREE Hub?</h3>
            <p className="text-sm text-[var(--muted-foreground)] mt-1">
              Discover the latest: real-time collaboration, enhanced 3D modelling, and automated
              compliance checks.
            </p>
            <ul className="mt-3 space-y-1 text-sm text-[var(--foreground)]">
              <li>• New System Analytics Dashboard</li>
              <li>• New Project Analytics</li>
              <li>• New look!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CREE Network KPIs */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-[var(--foreground)]">CREE Network</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              Real-time counter of partners and projects worldwide.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("projects")}
            className="shrink-0"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            View Full Projects Analytics
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <KpiCard
            title="CREE License Partners"
            value={networkKpis.licensePartnersCount}
            description={`Across ${networkKpis.licensePartnersCountries} countries`}
            icon={Building2}
          />
          <KpiCard
            title="CREEators"
            value={networkKpis.creeatorsCount}
            description={`Across ${networkKpis.creeatorsCountries} countries`}
            icon={Sparkles}
          />
          <KpiCard
            title="Products and Services Partners"
            value={networkKpis.productServiceCount}
            description={`Across ${networkKpis.productServiceCountries} countries`}
            icon={Building2}
          />
          <KpiCard
            title="Projects Under Construction"
            value={networkKpis.underConstructionCount}
            description={`CREE GFA ${networkKpis.formatGfa(networkKpis.underConstructionGfa)} m²`}
          />
          <KpiCard
            title="Completed Projects"
            value={networkKpis.completedCount}
            description={`CREE GFA ${networkKpis.formatGfa(networkKpis.completedGfa)} m²`}
            icon={MapPin}
          />
        </div>
      </section>

      {/* Network map */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h3 className="text-lg font-semibold text-[var(--foreground)]">Network map</h3>
          <Button variant="outline" size="sm" onClick={() => onNavigate("network")} className="shrink-0">
            View full map
          </Button>
        </div>
        <Card>
          <CardContent className="p-4">
            <HomeMap companies={data.companies} projects={data.projects} />
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--muted-foreground)]">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-1)]" /> License
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-2)]" /> Product
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-3)]" /> Service
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--chart-4)]" /> CREEator
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm bg-[var(--chart-5)]" /> Project (active)
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm bg-[var(--primary)]" /> Project (completed)
              </span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Recent Projects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[var(--foreground)]">Recent Projects</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate("projects")}>
            View all
          </Button>
        </div>
        <div className="space-y-3">
          {recentProjects.map((p) => {
            const partner = data.companies.find((c) => c.id === p.mainPartnerCompanyId)
            return (
              <Card
                key={p.id}
                className="cursor-pointer hover:bg-[var(--muted)]/50 transition-colors"
                onClick={() => onOpenProjectDetail(p.id)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {p.city}, {p.country} · {partner?.name}
                      </p>
                    </div>
                    <Badge variant="secondary">{p.phase}</Badge>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[var(--muted)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--primary)] transition-all"
                      style={{ width: `${phaseProgress(p.phase)}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}
