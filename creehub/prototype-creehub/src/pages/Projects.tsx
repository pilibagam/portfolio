import { useState, useMemo } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DataTable, type Column } from "@/components/shared/DataTable"
import { FilterBar } from "@/components/shared/FilterBar"
import { SearchInput } from "@/components/shared/SearchInput"
import { KpiCard } from "@/components/shared/KpiCard"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts"
import {
  Plus,
  Download,
  MapPin,
  Columns3,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { format } from "date-fns"
import {
  getPipelineWithGfa,
  getProjectsByPhase,
  getGfaByPhase,
  getInquiryTrend,
  getProjectsByTypeAndPhase,
  getPipelineByCountry,
  getCountriesAndContinents,
} from "@/data/selectors"
import type { Project } from "@/data/types"
import type { AppData } from "@/data/types"

const PHASES = ["All", "Initial Contact", "Tender", "Planning", "Design", "Construction", "Delivered"]
const PHASE_LABELS: Record<string, string> = {
  "Initial Contact": "Initial Contact",
  Tender: "Tender Phase",
  Planning: "Planning Phase",
  Design: "Design",
  Construction: "Construction",
  Delivered: "Completed",
}

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--primary)",
]

interface ProjectsProps {
  data: AppData
  onOpenProjectDetail: (id: string) => void
  onOpenCreateProject: () => void
}

const DEFAULT_VISIBLE_COLUMNS = ["name", "partner", "phase", "status", "created", "updated"]

export function Projects({ data, onOpenProjectDetail, onOpenCreateProject }: ProjectsProps) {
  const [mainTab, setMainTab] = useState<"list" | "charts">("list")
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState("updated")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc")
  const [visibleColumnIds, setVisibleColumnIds] = useState<Set<string>>(
    () => new Set(DEFAULT_VISIBLE_COLUMNS)
  )
  // Analytics filters
  const [donutPhaseFilter, setDonutPhaseFilter] = useState("All")
  const [tablePhaseFilter, setTablePhaseFilter] = useState("Tender")

  const projects = data.projects
  const pipeline = getPipelineWithGfa(projects)
  const { countries, continents } = getCountriesAndContinents(projects)
  const byPhase = getProjectsByPhase(projects)
  const gfaByPhase = getGfaByPhase(projects)
  const inquiryTrend = getInquiryTrend(projects)
  const totalProjects = projects.length
  const totalGfa = projects.reduce((s, p) => s + p.gfaTotal, 0)

  const filtered = useMemo(() => {
    let list = data.projects
    if (search)
      list = list.filter(
        p =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.city?.toLowerCase().includes(search.toLowerCase()) ||
          p.country?.toLowerCase().includes(search.toLowerCase()) ||
          data.companies.find(c => c.id === p.mainPartnerCompanyId)?.name.toLowerCase().includes(search.toLowerCase())
      )
    return list
  }, [data.projects, data.companies, search])

  const getSortValue = (row: Project, key: string): string | number => {
    switch (key) {
      case "name":
        return row.name
      case "partner":
        return data.companies.find(c => c.id === row.mainPartnerCompanyId)?.name ?? ""
      case "city":
        return row.city ?? ""
      case "country":
        return row.country ?? ""
      case "region":
        return row.region ?? ""
      case "phase":
        return row.phase
      case "status":
        return row.status
      case "gfaTotal":
        return row.gfaTotal
      case "gfaCree":
        return row.gfaCree
      case "typeOfUse":
        return (row.typeOfUse ?? []).join(", ")
      case "probability":
        return row.probability
      case "created":
        return row.createdAt
      case "updated":
        return row.updatedAt
      default:
        return ""
    }
  }

  const sorted = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1
    return [...filtered].sort((a, b) => {
      const va = getSortValue(a, sortKey)
      const vb = getSortValue(b, sortKey)
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir
      return String(va).localeCompare(String(vb)) * dir
    })
  }, [filtered, sortKey, sortDir, data.companies])

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(prev => (prev === "asc" ? "desc" : "asc"))
    else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  const toggleColumn = (id: string) => {
    setVisibleColumnIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        if (next.size <= 1) return prev
        next.delete(id)
      } else next.add(id)
      return next
    })
  }

  const donutData = useMemo(() => {
    const list = donutPhaseFilter === "All" ? projects : projects.filter(p => p.phase === donutPhaseFilter)
    const byCountry: Record<string, number> = {}
    for (const p of list) {
      byCountry[p.country] = (byCountry[p.country] ?? 0) + p.gfaTotal
    }
    return Object.entries(byCountry)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, value], i) => ({ name, value, fill: CHART_COLORS[i % CHART_COLORS.length] }))
  }, [projects, donutPhaseFilter])

  const typesByPhaseData = useMemo(
    () => getProjectsByTypeAndPhase(projects, tablePhaseFilter),
    [projects, tablePhaseFilter]
  )
  const pipelineByCountryData = useMemo(
    () => getPipelineByCountry(projects, tablePhaseFilter),
    [projects, tablePhaseFilter]
  )
  const tableTotal = tablePhaseFilter === "All" ? totalProjects : projects.filter(p => p.phase === tablePhaseFilter).length

  const allColumnDefs: (Column<Project> & { sortKey: string })[] = [
    {
      id: "name",
      header: "Project",
      sortKey: "name",
      accessor: row => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-[var(--muted-foreground)]">{row.city}, {row.country}</p>
        </div>
      ),
    },
    {
      id: "partner",
      header: "Partner",
      sortKey: "partner",
      accessor: row => {
        const c = data.companies.find(co => co.id === row.mainPartnerCompanyId)
        return c?.name ?? "-"
      },
    },
    {
      id: "city",
      header: "City",
      sortKey: "city",
      accessor: row => row.city ?? "-",
    },
    {
      id: "country",
      header: "Country",
      sortKey: "country",
      accessor: row => row.country,
    },
    {
      id: "region",
      header: "Region",
      sortKey: "region",
      accessor: row => row.region ?? "-",
    },
    {
      id: "phase",
      header: "Phase",
      sortKey: "phase",
      accessor: row => <Badge variant="outline">{row.phase}</Badge>,
    },
    {
      id: "status",
      header: "Status",
      sortKey: "status",
      accessor: row => (
        <Badge variant={row.status === "Completed" ? "default" : "secondary"}>{row.status}</Badge>
      ),
    },
    {
      id: "gfaTotal",
      header: "GFA Total (m²)",
      sortKey: "gfaTotal",
      accessor: row => row.gfaTotal.toLocaleString(),
    },
    {
      id: "gfaCree",
      header: "GFA CREE (m²)",
      sortKey: "gfaCree",
      accessor: row => row.gfaCree.toLocaleString(),
    },
    {
      id: "typeOfUse",
      header: "Type of Use",
      sortKey: "typeOfUse",
      accessor: row => (row.typeOfUse?.length ? row.typeOfUse.join(", ") : "-"),
    },
    {
      id: "probability",
      header: "Probability",
      sortKey: "probability",
      accessor: row => `${row.probability}%`,
    },
    {
      id: "created",
      header: "Created",
      sortKey: "created",
      accessor: row => format(new Date(row.createdAt), "MMM d, yyyy"),
    },
    {
      id: "updated",
      header: "Updated",
      sortKey: "updated",
      accessor: row => format(new Date(row.updatedAt), "MMM d, yyyy"),
    },
  ]

  const listColumns = useMemo(
    () =>
      allColumnDefs
        .filter(c => visibleColumnIds.has(c.id))
        .map(({ sortKey, ...col }) => ({ ...col, sortKey })),
    [visibleColumnIds, data.companies]
  )

  const exportCsv = () => {
    const headers = listColumns.map(c => c.header)
    const rows = sorted.map(p => {
      const c = data.companies.find(co => co.id === p.mainPartnerCompanyId)
      const row: Record<string, string | number> = {
        name: p.name,
        partner: c?.name ?? "",
        city: p.city ?? "",
        country: p.country,
        region: p.region ?? "",
        phase: p.phase,
        status: p.status,
        gfaTotal: p.gfaTotal,
        gfaCree: p.gfaCree,
        typeOfUse: (p.typeOfUse ?? []).join("; "),
        probability: p.probability,
        created: p.createdAt,
        updated: p.updatedAt,
      }
      return listColumns.map(col => String(row[col.id] ?? "")).join(",")
    })
    const csv = [headers.join(","), ...rows].join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "projects-export.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  const barPhaseData = byPhase.map(({ phase }) => ({
    phase: PHASE_LABELS[phase] ?? phase,
    count: byPhase.find(p => p.phase === phase)?.count ?? 0,
    gfa: gfaByPhase.find(p => p.phase === phase)?.gfa ?? 0,
  }))
  const lineData = inquiryTrend.map(({ month, count }) => ({
    month: format(new Date(month + "-01"), "MMM"),
    inquiries: count,
  }))
  const totalInquiries = inquiryTrend.reduce((s, { count }) => s + count, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Manage and track your construction projects"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={exportCsv}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm" onClick={onOpenCreateProject}>
              <Plus className="h-4 w-4 mr-2" />
              Create Project
            </Button>
          </div>
        }
      />

      <Tabs value={mainTab} onValueChange={v => setMainTab(v as "list" | "charts")}>
        <TabsList>
          <TabsTrigger value="list">List</TabsTrigger>
          <TabsTrigger value="charts">Charts</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-6">
          <FilterBar className="mb-4">
            <SearchInput
              placeholder="Search by name, partner, city or country..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Columns3 className="h-4 w-4 mr-2" />
                  Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Show columns</DropdownMenuLabel>
                {allColumnDefs.map(col => (
                  <DropdownMenuCheckboxItem
                    key={col.id}
                    checked={visibleColumnIds.has(col.id)}
                    onCheckedChange={() => toggleColumn(col.id)}
                    onSelect={e => e.preventDefault()}
                  >
                    {col.header}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </FilterBar>
          <DataTable
            columns={listColumns}
            data={sorted}
            keyExtractor={row => row.id}
            onRowClick={row => onOpenProjectDetail(row.id)}
            emptyMessage="No projects found"
            sortConfig={{
              sortKey,
              sortDir,
              onSort: handleSort,
            }}
          />
        </TabsContent>

        <TabsContent value="charts" className="mt-6 space-y-8">
          {/* KPI row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <KpiCard
              title="Countries with CREE Projects"
              value={countries}
              description={`Across ${continents} continents`}
              icon={MapPin}
            />
            <KpiCard
              title="Projects Under Evaluation"
              value={pipeline.underEvaluationCount}
              description={`CREE GFA ${pipeline.formatGfa(pipeline.underEvaluationGfa)} m²`}
            />
            <KpiCard
              title="Guaranteed Projects in Pipeline"
              value={pipeline.guaranteedCount}
              description={`CREE GFA ${pipeline.formatGfa(pipeline.guaranteedGfa)} m²`}
            />
            <KpiCard
              title="Projects Under Construction"
              value={pipeline.underConstructionCount}
              description={`CREE GFA ${pipeline.formatGfa(pipeline.underConstructionGfa)} m²`}
            />
            <KpiCard
              title="Completed Projects"
              value={pipeline.completedCount}
              description={`CREE GFA ${pipeline.formatGfa(pipeline.completedGfa)} m²`}
            />
          </div>

          {/* Bar charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-[var(--foreground)]">Projects by Project Phase</h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">{totalProjects} Total Projects</p>
                <div className="h-[280px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barPhaseData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <XAxis dataKey="phase" tick={{ fontSize: 11 }} />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-[var(--foreground)]">CREE GFA (m²) by Project Phase</h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  {totalGfa.toLocaleString("en-US", { maximumFractionDigits: 0 })} m² total
                </p>
                <div className="h-[280px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barPhaseData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <XAxis dataKey="phase" tick={{ fontSize: 11 }} />
                      <YAxis tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                      <Tooltip formatter={(v: number | undefined) => (v != null ? v.toLocaleString() : "")} />
                      <Bar dataKey="gfa" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Donut + Line row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)]">Projects by Phase and Country</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mt-1">{totalProjects} Projects</p>
                  </div>
                  <Select value={donutPhaseFilter} onValueChange={setDonutPhaseFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Phase" />
                    </SelectTrigger>
                    <SelectContent>
                      {PHASES.map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="h-[260px] mt-4 flex items-center gap-4">
                  <div className="w-[180px] h-[180px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={donutData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={75}
                          paddingAngle={2}
                        >
                          {donutData.map((entry) => (
                            <Cell key={entry.name} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v: number | undefined) => (v != null ? v.toLocaleString() : "")} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1 space-y-1 text-sm">
                    {donutData.map((d) => (
                      <div key={d.name} className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: d.fill }}
                        />
                        <span className="truncate">{d.name}</span>
                        <span className="text-[var(--muted-foreground)] shrink-0">
                          {d.value.toLocaleString()} m²
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-[var(--foreground)]">Project Database Growth</h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">{totalInquiries} Project Inquiries</p>
                <div className="h-[260px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lineData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="inquiries"
                        name="Inquiries"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        dot={{ fill: "var(--primary)" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tables row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)]">Project Types Across Phases</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mt-1">
                      {tableTotal} Projects in {tablePhaseFilter === "All" ? "All Phases" : tablePhaseFilter}
                    </p>
                  </div>
                  <Select value={tablePhaseFilter} onValueChange={setTablePhaseFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Phase" />
                    </SelectTrigger>
                    <SelectContent>
                      {PHASES.map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="rounded-md border border-[var(--border)] overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--muted)]/50">
                        <th className="text-left p-3 font-medium">Type of Use</th>
                        <th className="text-right p-3 font-medium"># of Projects</th>
                        <th className="text-right p-3 font-medium">CREE GFA</th>
                        <th className="text-right p-3 font-medium">% of Projects</th>
                      </tr>
                    </thead>
                    <tbody>
                      {typesByPhaseData.map((row, i) => (
                        <tr key={row.typeOfUse} className="border-b border-[var(--border)] last:border-0">
                          <td className="p-3">
                            <span
                              className="inline-block w-2 h-2 rounded-full mr-2 align-middle"
                              style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                            />
                            {row.typeOfUse}
                          </td>
                          <td className="p-3 text-right">{row.count}</td>
                          <td className="p-3 text-right">{row.gfa.toLocaleString()}</td>
                          <td className="p-3 text-right">{row.pct}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)]">Pipeline Projects by Country</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mt-1">
                      {tableTotal} Projects in {tablePhaseFilter === "All" ? "All Phases" : tablePhaseFilter}
                    </p>
                  </div>
                  <Select value={tablePhaseFilter} onValueChange={setTablePhaseFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Phase" />
                    </SelectTrigger>
                    <SelectContent>
                      {PHASES.map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="rounded-md border border-[var(--border)] overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--muted)]/50">
                        <th className="text-left p-3 font-medium">Country</th>
                        <th className="text-right p-3 font-medium"># of Projects</th>
                        <th className="text-right p-3 font-medium">CREE GFA</th>
                        <th className="text-right p-3 font-medium">% of Projects</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pipelineByCountryData.map(row => (
                        <tr key={row.country} className="border-b border-[var(--border)] last:border-0">
                          <td className="p-3">{row.country}</td>
                          <td className="p-3 text-right">{row.count}</td>
                          <td className="p-3 text-right">{row.gfa.toLocaleString()}</td>
                          <td className="p-3 text-right">{row.pct}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
