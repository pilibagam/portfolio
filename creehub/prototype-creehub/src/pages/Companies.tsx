import { useState } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { DataTable, type Column } from "@/components/shared/DataTable"
import { FilterBar } from "@/components/shared/FilterBar"
import { SearchInput } from "@/components/shared/SearchInput"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import type { Company } from "@/data/types"
import type { AppData } from "@/data/types"

interface CompaniesProps {
  data: AppData
  onOpenBackgroundCheck: (company?: Company) => void
}

export function Companies({ data, onOpenBackgroundCheck }: CompaniesProps) {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("All")
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)

  const filtered = data.companies.filter(c => {
    if (typeFilter !== "All" && c.partnerType !== typeFilter) return false
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const columns: Column<Company>[] = [
    { id: "name", header: "Company", accessor: row => row.name },
    { id: "type", header: "Type", accessor: row => <Badge variant="outline">{row.partnerType}</Badge> },
    { id: "location", header: "Location", accessor: row => `${row.city}, ${row.country}` },
    { id: "employees", header: "Employees", accessor: row => row.employeeCount ?? "-" },
    {
      id: "projects",
      header: "Projects",
      accessor: row => data.projects.filter(p => p.mainPartnerCompanyId === row.id).length,
    },
    { id: "joinDate", header: "Join date", accessor: row => format(new Date(row.joinDate), "MMM d, yyyy") },
    { id: "status", header: "Status", accessor: row => <Badge variant={row.status === "Active" ? "default" : "secondary"}>{row.status}</Badge> },
    { id: "rating", header: "Rating", accessor: row => row.rating ? `★ ${row.rating}` : "-" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Companies"
        description="Partner and client directory"
      />
      <FilterBar>
        <SearchInput placeholder="Search companies..." value={search} onChange={e => setSearch(e.target.value)} />
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Partner type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All types</SelectItem>
            <SelectItem value="License Partner">License Partner</SelectItem>
            <SelectItem value="Product Partner">Product Partner</SelectItem>
            <SelectItem value="Service Partner">Service Partner</SelectItem>
            <SelectItem value="CREEator">CREEator</SelectItem>
          </SelectContent>
        </Select>
      </FilterBar>
      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={row => row.id}
        onRowClick={row => setSelectedCompany(row)}
        emptyMessage="No companies found"
      />

      <Dialog open={!!selectedCompany} onOpenChange={open => !open && setSelectedCompany(null)}>
        <DialogContent onClose={() => setSelectedCompany(null)}>
          <DialogHeader>
            <DialogTitle>{selectedCompany?.name}</DialogTitle>
            <DialogDescription>
              {selectedCompany?.partnerType} · {selectedCompany?.city}, {selectedCompany?.country}
            </DialogDescription>
          </DialogHeader>
          {selectedCompany && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium">Website</p>
                <a href={selectedCompany.website} className="text-[var(--primary)] text-sm hover:underline">
                  {selectedCompany.website}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium">Specialties</p>
                <p className="text-sm">{selectedCompany.specialties.join(", ")}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Certifications</p>
                <p className="text-sm">{selectedCompany.certifications.join(", ") || "None"}</p>
              </div>
              <Button onClick={() => onOpenBackgroundCheck(selectedCompany)}>
                Run Background Check
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
