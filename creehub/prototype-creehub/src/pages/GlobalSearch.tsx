import { PageHeader } from "@/components/layout/PageHeader"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import type { AppData } from "@/data/types"

interface GlobalSearchProps {
  query: string
  data: AppData
  onNavigate: (route: string) => void
  onOpenProject?: (id: string) => void
  onClose: () => void
}

export function GlobalSearch({ query, data, onNavigate, onOpenProject, onClose }: GlobalSearchProps) {
  const q = query.toLowerCase().trim()
  const projects = q
    ? data.projects.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          data.companies.find(c => c.id === p.mainPartnerCompanyId)?.name.toLowerCase().includes(q)
      )
    : data.projects.slice(0, 5)
  const knowledge = q
    ? data.knowledgeItems.filter(
        k =>
          k.title.toLowerCase().includes(q) ||
          k.tags.some(t => t.toLowerCase().includes(q))
      )
    : data.knowledgeItems.slice(0, 5)
  const companies = q
    ? data.companies.filter(c => c.name.toLowerCase().includes(q))
    : data.companies.slice(0, 5)
  const files = q
    ? data.configuratorFiles.filter(f => f.fileName.toLowerCase().includes(q))
    : data.configuratorFiles.slice(0, 5)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Search"
        description={query ? `Results for "${query}"` : "Search across projects, knowledge, companies, and files"}
      />
      <Tabs defaultValue="projects">
        <TabsList>
          <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
          <TabsTrigger value="knowledge">Knowledge ({knowledge.length})</TabsTrigger>
          <TabsTrigger value="companies">Companies ({companies.length})</TabsTrigger>
          <TabsTrigger value="files">Files ({files.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-4">
          <div className="space-y-2">
            {projects.map(p => {
              const partner = data.companies.find(c => c.id === p.mainPartnerCompanyId)
              return (
                <Card
                  key={p.id}
                  className="cursor-pointer hover:bg-[var(--muted)]/50"
                  onClick={() => { onNavigate("projects"); onOpenProject?.(p.id); onClose(); }}
                >
                  <CardContent className="p-4">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      {p.city}, {p.country} · {partner?.name} · {p.phase}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
            {projects.length === 0 && <p className="text-[var(--muted-foreground)]">No projects found</p>}
          </div>
        </TabsContent>
        <TabsContent value="knowledge" className="mt-4">
          <div className="space-y-2">
            {knowledge.map(k => (
              <Card
                key={k.id}
                className="cursor-pointer hover:bg-[var(--muted)]/50"
                onClick={() => { onNavigate("knowledge"); onClose(); }}
              >
                <CardContent className="p-4">
                  <p className="font-medium">{k.title}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    {k.category} · {format(new Date(k.createdAt), "MMM d")}
                  </p>
                </CardContent>
              </Card>
            ))}
            {knowledge.length === 0 && <p className="text-[var(--muted-foreground)]">No articles found</p>}
          </div>
        </TabsContent>
        <TabsContent value="companies" className="mt-4">
          <div className="space-y-2">
            {companies.map(c => (
              <Card
                key={c.id}
                className="cursor-pointer hover:bg-[var(--muted)]/50"
                onClick={() => { onNavigate("companies"); onClose(); }}
              >
                <CardContent className="p-4">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    <Badge variant="outline" className="mr-1">{c.partnerType}</Badge>
                    {c.city}, {c.country}
                  </p>
                </CardContent>
              </Card>
            ))}
            {companies.length === 0 && <p className="text-[var(--muted-foreground)]">No companies found</p>}
          </div>
        </TabsContent>
        <TabsContent value="files" className="mt-4">
          <div className="space-y-2">
            {files.map(f => (
              <Card
                key={f.id}
                className="cursor-pointer hover:bg-[var(--muted)]/50"
                onClick={() => { onNavigate("configurator"); onClose(); }}
              >
                <CardContent className="p-4">
                  <p className="font-medium">{f.fileName}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    {format(new Date(f.lastModified), "MMM d")} · {f.status}
                  </p>
                </CardContent>
              </Card>
            ))}
            {files.length === 0 && <p className="text-[var(--muted-foreground)]">No files found</p>}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
