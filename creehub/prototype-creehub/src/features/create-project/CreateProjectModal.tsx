import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Project } from "@/data/types"
import type { AppData } from "@/data/types"

const PHASES = ["Initial Contact", "Tender", "Planning", "Design", "Construction", "Delivered"]
const STATUSES = ["Active", "On Hold", "Completed"]
const TYPES_OF_USE = ["Residential", "Office", "Retail", "Healthcare", "Education", "Hospitality", "Industrial"]

type CreateProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt" | "participants" | "isActive">

interface CreateProjectModalProps {
  open: boolean
  onClose: () => void
  data: AppData
  onSave: (project: CreateProjectInput) => void
}

export function CreateProjectModal({ open, onClose, data, onSave }: CreateProjectModalProps) {
  const [name, setName] = useState("")
  const [country, setCountry] = useState("")
  const [region, setRegion] = useState("")
  const [city, setCity] = useState("")
  const [phase, setPhase] = useState("Planning")
  const [status, setStatus] = useState("Active")
  const [typeOfUse, setTypeOfUse] = useState<string[]>([])
  const [gfaTotal, setGfaTotal] = useState("")
  const [gfaCree, setGfaCree] = useState("")
  const [mainPartnerId, setMainPartnerId] = useState("")

  const handleSave = () => {
    const gfaT = parseInt(gfaTotal, 10)
    const gfaC = parseInt(gfaCree, 10)
    if (!name || !country || !city || !phase || !status || typeOfUse.length === 0 || !gfaT || !gfaC || !mainPartnerId) {
      return
    }
    if (gfaC > gfaT) return
    const coords: [number, number] = [0, 0]
    const partner = data.companies.find(c => c.id === mainPartnerId)
    if (partner) {
      coords[0] = partner.coordinates[0]
      coords[1] = partner.coordinates[1]
    }
    onSave({
      name,
      country,
      region: region || country,
      city,
      coordinates: coords,
      phase: phase as Project["phase"],
      status: status as Project["status"],
      typeOfUse,
      gfaTotal: gfaT,
      gfaCree: gfaC,
      mainPartnerCompanyId: mainPartnerId,
      probability: (phase === "Delivered" ? 100 : 50) as Project["probability"],
      isCree: true,
    })
    setName("")
    setCountry("")
    setRegion("")
    setCity("")
    setGfaTotal("")
    setGfaCree("")
    setMainPartnerId("")
    onClose()
  }

  const countries = [...new Set(data.projects.map(p => p.country))]
  const partnerCompanies = data.companies.filter(c => c.partnerType !== "CREEator" && c.status === "Active")

  const isValid =
    name.trim() &&
    country &&
    city &&
    phase &&
    status &&
    typeOfUse.length > 0 &&
    gfaTotal &&
    gfaCree &&
    mainPartnerId &&
    parseInt(gfaCree, 10) <= parseInt(gfaTotal, 10)

  return (
    <Dialog open={open} onOpenChange={open => !open && onClose()}>
      <DialogContent onClose={onClose}>
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
          <DialogDescription>
            Add a new project. Required fields are marked.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
          <div>
            <Label>Name *</Label>
            <Input value={name} onChange={e => setName(e.target.value)} placeholder="Project name" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Country *</Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Region</Label>
              <Input value={region} onChange={e => setRegion(e.target.value)} placeholder="Region" />
            </div>
          </div>
          <div>
            <Label>City *</Label>
            <Input value={city} onChange={e => setCity(e.target.value)} placeholder="City" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phase *</Label>
              <Select value={phase} onValueChange={setPhase}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PHASES.map(p => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status *</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Type of use *</Label>
            <div className="flex flex-wrap gap-2 mt-1">
              {TYPES_OF_USE.map(t => (
                <label key={t} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={typeOfUse.includes(t)}
                    onChange={e =>
                      setTypeOfUse(prev =>
                        e.target.checked ? [...prev, t] : prev.filter(x => x !== t)
                      )
                    }
                  />
                  {t}
                </label>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Total GFA (m²) *</Label>
              <Input
                type="number"
                value={gfaTotal}
                onChange={e => setGfaTotal(e.target.value)}
                placeholder="e.g. 5000"
              />
            </div>
            <div>
              <Label>CREE GFA (m²) *</Label>
              <Input
                type="number"
                value={gfaCree}
                onChange={e => setGfaCree(e.target.value)}
                placeholder="e.g. 3500"
              />
            </div>
          </div>
          <div>
            <Label>Main partner *</Label>
            <Select value={mainPartnerId} onValueChange={setMainPartnerId}>
              <SelectTrigger>
                <SelectValue placeholder="Select partner" />
              </SelectTrigger>
              <SelectContent>
                {partnerCompanies.map(c => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={!isValid}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
