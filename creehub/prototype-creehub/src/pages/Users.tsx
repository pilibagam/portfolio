import { useState } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { DataTable, type Column } from "@/components/shared/DataTable"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { format } from "date-fns"
import { Plus } from "lucide-react"
import type { User } from "@/data/types"
import type { AppData } from "@/data/types"

interface UsersProps {
  data: AppData
  onInviteUser: () => void
}

const RIGHTS_GROUPS = [
  { label: "Projects", rights: ["view", "create", "edit", "delete"] },
  { label: "Knowledge", rights: ["view", "create", "edit"] },
  { label: "Configurator", rights: ["view", "create", "share"] },
  { label: "Network", rights: ["view", "export"] },
]

export function Users({ data, onInviteUser }: UsersProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [inviteOpen, setInviteOpen] = useState(false)

  const columns: Column<User>[] = [
    { id: "name", header: "Name", accessor: row => row.name },
    { id: "email", header: "Email", accessor: row => row.email },
    { id: "role", header: "Role", accessor: row => <Badge variant="outline">{row.role}</Badge> },
    {
      id: "company",
      header: "Company",
      accessor: row =>
        row.companyId
          ? data.companies.find(c => c.id === row.companyId)?.name ?? "-"
          : "-",
    },
    { id: "status", header: "Status", accessor: row => <Badge variant={row.status === "Active" ? "default" : "secondary"}>{row.status}</Badge> },
    { id: "lastLogin", header: "Last login", accessor: row => format(new Date(row.lastLogin), "MMM d, yyyy") },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="User management"
        actions={
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Invite User
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={data.users}
        keyExtractor={row => row.id}
        onRowClick={row => setSelectedUser(row)}
        emptyMessage="No users found"
      />

      <Dialog open={!!selectedUser} onOpenChange={open => !open && setSelectedUser(null)}>
        <DialogContent onClose={() => setSelectedUser(null)}>
          <DialogHeader>
            <DialogTitle>{selectedUser?.name}</DialogTitle>
            <DialogDescription>{selectedUser?.email}</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium">Company</p>
                <p className="text-sm">
                  {selectedUser.companyId
                    ? data.companies.find(c => c.id === selectedUser.companyId)?.name ?? "-"
                    : "-"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">Project statistics</p>
                <p className="text-sm">
                  {data.projects.filter(p => p.participants.some(par => par.userId === selectedUser.id)).length} projects
                </p>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Rights</p>
                <div className="space-y-2">
                  {RIGHTS_GROUPS.map(g => (
                    <div key={g.label}>
                      <p className="text-xs text-[var(--muted-foreground)]">{g.label}</p>
                      <div className="flex gap-4 mt-1">
                        {g.rights.map(r => (
                          <label key={r} className="flex items-center gap-2 text-sm">
                            <Checkbox defaultChecked={selectedUser.rights.includes("all") || selectedUser.rights.includes(r)} />
                            {r}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent onClose={() => setInviteOpen(false)}>
          <DialogHeader>
            <DialogTitle>Invite user</DialogTitle>
            <DialogDescription>Send an invitation to join CREE Hub</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-[var(--muted-foreground)]">
            Invitation sent successfully (simulated). New user will appear in the list.
          </p>
          <Button onClick={() => { onInviteUser(); setInviteOpen(false); }}>Done</Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
