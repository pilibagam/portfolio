import { useState } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { DataTable, type Column } from "@/components/shared/DataTable"
import { KpiCard } from "@/components/shared/KpiCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Link2, Brain, FileWarning } from "lucide-react"
import { format } from "date-fns"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import type { ConfiguratorFile } from "@/data/types"
import type { AppData } from "@/data/types"

interface ConfiguratorProps {
  data: AppData
  onLinkFile: (fileId: string, projectId: string) => void
  onBrainAsk: (message: string) => void
}

export function Configurator({ data, onLinkFile, onBrainAsk }: ConfiguratorProps) {
  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>("all")
  const [linkingFile, setLinkingFile] = useState<ConfiguratorFile | null>(null)
  const [selectedProjectToLink, setSelectedProjectToLink] = useState<string>("")
  const [selectedFileDetail, setSelectedFileDetail] = useState<ConfiguratorFile | null>(null)

  const filesFiltered = selectedProjectFilter === "all"
    ? data.configuratorFiles
    : data.configuratorFiles.filter(f => f.linkedProjectId === selectedProjectFilter)

  const linkedCount = data.configuratorFiles.filter(f => f.metrics.linked).length
  const unlinkedCount = data.configuratorFiles.length - linkedCount
  const newThisMonth = data.configuratorFiles.filter(
    f => new Date(f.lastModified).getMonth() === new Date().getMonth()
  ).length
  const topContributor = data.users.reduce<{ name: string; count: number } | null>((acc, u) => {
    const count = data.configuratorFiles.filter(f => f.ownerUserId === u.id).length
    if (!acc || count > acc.count) return { name: u.name, count }
    return acc
  }, null)
  const mostShared = data.configuratorFiles.filter(f => f.sharedByOthers).sort(
    (a, b) => (b.metrics.shareCount ?? 0) - (a.metrics.shareCount ?? 0)
  )[0]
  const draftRate = data.configuratorFiles.length > 0
    ? Math.round((unlinkedCount / data.configuratorFiles.length) * 100)
    : 0

  const pieData = [
    { name: "Linked", value: linkedCount, color: "var(--primary)" },
    { name: "Unlinked", value: unlinkedCount, color: "var(--chart-5)" },
  ]

  const columns: Column<ConfiguratorFile>[] = [
    {
      id: "fileName",
      header: "File",
      accessor: row => (
        <div className="flex items-center gap-2">
          {!row.metrics.linked && <FileWarning className="h-4 w-4 text-amber-500" aria-hidden />}
          <span>{row.fileName}</span>
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessor: row => (
        <Badge variant={row.status === "Online" ? "default" : "secondary"}>{row.status}</Badge>
      ),
    },
    {
      id: "owner",
      header: "Owner",
      accessor: row => data.users.find(u => u.id === row.ownerUserId)?.name ?? "-",
    },
    {
      id: "linkedProject",
      header: "Linked project",
      accessor: row =>
        row.linkedProjectId
          ? data.projects.find(p => p.id === row.linkedProjectId)?.name ?? "-"
          : "-",
    },
    {
      id: "lastModified",
      header: "Last modified",
      accessor: row => format(new Date(row.lastModified), "MMM d, yyyy"),
    },
    {
      id: "actions",
      header: "",
      accessor: row => (
        <div className="flex gap-1">
          {!row.metrics.linked ? (
            <Button
              variant="outline"
              size="sm"
              onClick={e => {
                e.stopPropagation()
                setLinkingFile(row)
                setSelectedProjectToLink("")
              }}
            >
              <Link2 className="h-4 w-4 mr-1" />
              Link
            </Button>
          ) : null}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={e => {
              e.stopPropagation()
              setSelectedFileDetail(row)
            }}
            aria-label="View details"
          >
            <Brain className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  const handleLink = () => {
    if (linkingFile && selectedProjectToLink) {
      onLinkFile(linkingFile.id, selectedProjectToLink)
      setLinkingFile(null)
      setSelectedProjectToLink("")
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Configurator"
        description="Design file manager"
      />

      <Tabs defaultValue="designs">
        <TabsList>
          <TabsTrigger value="designs">Your Designs</TabsTrigger>
          <TabsTrigger value="company">Company Designs</TabsTrigger>
          <TabsTrigger value="shared">Shared by Others</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="designs" className="mt-4">
          <div className="flex gap-4">
            <div className="w-56 shrink-0">
              <p className="text-sm font-medium mb-2">Filter by project</p>
              <Select value={selectedProjectFilter} onValueChange={setSelectedProjectFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All projects</SelectItem>
                  {data.projects.slice(0, 20).map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <DataTable
                columns={columns}
                data={filesFiltered}
                keyExtractor={row => row.id}
                emptyMessage="No design files found"
              />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="company" className="mt-4">
          <DataTable
            columns={columns}
            data={data.configuratorFiles}
            keyExtractor={row => row.id}
            emptyMessage="No company designs"
          />
        </TabsContent>
        <TabsContent value="shared" className="mt-4">
          <DataTable
            columns={columns}
            data={data.configuratorFiles.filter(f => f.sharedByOthers)}
            keyExtractor={row => row.id}
            emptyMessage="No shared files"
          />
        </TabsContent>
        <TabsContent value="analytics" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <KpiCard title="New this month" value={newThisMonth} />
            <KpiCard title="Top contributor" value={topContributor?.name ?? "-"} />
            <KpiCard title="Most shared" value={mostShared?.fileName ?? "-"} />
            <KpiCard title="Draft adoption" value={`${100 - draftRate}%`} />
          </div>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Linked vs unlinked</h3>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                    >
                      {pieData.map((e, i) => (
                        <Cell key={i} fill={e.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!linkingFile} onOpenChange={open => !open && setLinkingFile(null)}>
        <DialogContent onClose={() => setLinkingFile(null)}>
          <DialogHeader>
            <DialogTitle>Link to project</DialogTitle>
            <DialogDescription>
              Link {linkingFile?.fileName} to a project
            </DialogDescription>
          </DialogHeader>
          <Select value={selectedProjectToLink} onValueChange={setSelectedProjectToLink}>
            <SelectTrigger>
              <SelectValue placeholder="Select project" />
            </SelectTrigger>
            <SelectContent>
              {data.projects.map(p => (
                <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DialogFooter>
            <Button variant="outline" onClick={() => setLinkingFile(null)}>Cancel</Button>
            <Button onClick={handleLink} disabled={!selectedProjectToLink}>Link</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedFileDetail} onOpenChange={open => !open && setSelectedFileDetail(null)}>
        <DialogContent onClose={() => setSelectedFileDetail(null)}>
          <DialogHeader>
            <DialogTitle>{selectedFileDetail?.fileName}</DialogTitle>
            <DialogDescription>
              Last modified: {selectedFileDetail && format(new Date(selectedFileDetail.lastModified), "MMM d, yyyy")}
            </DialogDescription>
          </DialogHeader>
          <Button
            className="w-full"
            onClick={() => {
              selectedFileDetail && onBrainAsk(`Tell me about this design: ${selectedFileDetail.fileName}`)
              setSelectedFileDetail(null)
            }}
          >
            <Brain className="h-4 w-4 mr-2" />
            Ask BrAIn about this design
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
