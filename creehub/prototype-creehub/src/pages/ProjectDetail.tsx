import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain } from "lucide-react"
import { format } from "date-fns"
import type { Project } from "@/data/types"
import type { AppData } from "@/data/types"

interface ProjectDetailProps {
  project: Project | null
  data: AppData
  open: boolean
  onClose: () => void
  onBrainAsk: (message: string) => void
}

export function ProjectDetail({ project, data, open, onClose, onBrainAsk }: ProjectDetailProps) {
  if (!project) return null

  const partner = data.companies.find(c => c.id === project.mainPartnerCompanyId)
  const linkedFiles = data.configuratorFiles.filter(f => f.linkedProjectId === project.id)
  const relatedKnowledge = data.knowledgeItems.filter(
    k =>
      k.tags.some(t => project.typeOfUse.some(u => u.toLowerCase().includes(t))) ||
      k.category === "Projects"
  ).slice(0, 3)
  const participants = project.participants
    .map(p => data.users.find(u => u.id === p.userId))
    .filter(Boolean)

  return (
    <Sheet open={open} onOpenChange={() => onClose()}>
      <SheetContent side="right" onClose={onClose} className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{project.name}</SheetTitle>
          <SheetDescription>
            {project.city}, {project.country} · {project.region}
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-6">
          <div className="flex gap-2 flex-wrap">
            <Badge variant={project.status === "Completed" ? "default" : "secondary"}>
              {project.status}
            </Badge>
            <Badge variant="outline">{project.phase}</Badge>
            {project.isCree && <Badge variant="chart3">CREE</Badge>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">Total GFA</p>
              <p className="font-semibold">{project.gfaTotal.toLocaleString()} m²</p>
            </div>
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">CREE GFA</p>
              <p className="font-semibold">{project.gfaCree.toLocaleString()} m²</p>
            </div>
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">Probability</p>
              <p className="font-semibold">{project.probability}%</p>
            </div>
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">Main Partner</p>
              <p className="font-semibold">{partner?.name ?? "-"}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Type of Use</p>
            <div className="flex gap-1 flex-wrap">
              {project.typeOfUse.map(t => (
                <Badge key={t} variant="outline">{t}</Badge>
              ))}
            </div>
          </div>

          {participants.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Participants</p>
              <ul className="space-y-1 text-sm">
                {participants.map((u, i) => (
                  u && <li key={u.id}>{u.name} ({project.participants[i]?.role})</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-sm font-medium mb-2">Dates</p>
            <p className="text-sm text-[var(--muted-foreground)]">
              Created {format(new Date(project.createdAt), "MMM d, yyyy")} · Updated{" "}
              {format(new Date(project.updatedAt), "MMM d, yyyy")}
            </p>
          </div>

          {(linkedFiles.length > 0 || relatedKnowledge.length > 0) && (
            <div>
              <p className="text-sm font-medium mb-2">Related items</p>
              <ul className="space-y-1 text-sm">
                {linkedFiles.map(f => (
                  <li key={f.id}>
                    <a href="#" className="text-[var(--primary)] hover:underline">
                      {f.fileName}
                    </a>{" "}
                    (Configurator)
                  </li>
                ))}
                {relatedKnowledge.map(k => (
                  <li key={k.id}>
                    <a href="#" className="text-[var(--primary)] hover:underline">
                      {k.title}
                    </a>{" "}
                    (Knowledge)
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              onBrainAsk(`Summarize this project and missing info: ${project.name}`)
              onClose()
            }}
          >
            <Brain className="h-4 w-4 mr-2" />
            Open in BrAIn
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
