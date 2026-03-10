import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Home,
  FolderKanban,
  LayoutGrid,
  Settings,
  FileText,
  Share2,
  Building2,
  Users,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import type { UserRole } from "@/data/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

interface NavItem {
  id: string
  label: string
  icon: React.ElementType
  roles: UserRole[]
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home, roles: ["Partner", "HQ"] },
  { id: "portfolio", label: "Portfolio", icon: FolderKanban, roles: ["Public", "Partner", "HQ"] },
  { id: "projects", label: "Projects", icon: LayoutGrid, roles: ["Partner", "HQ"] },
  { id: "configurator", label: "Configurator", icon: Settings, roles: ["Partner", "HQ"] },
  { id: "knowledge", label: "Knowledge", icon: FileText, roles: ["Partner", "HQ"] },
  { id: "network", label: "Network", icon: Share2, roles: ["Partner", "HQ"] },
  { id: "companies", label: "Companies", icon: Building2, roles: ["HQ"] },
  { id: "users", label: "Users", icon: Users, roles: ["HQ"] },
  { id: "profile", label: "Profile", icon: User, roles: ["Partner", "HQ"] },
]

interface SidebarProps {
  activeRoute: string
  activeRole: UserRole
  onNavigate: (route: string) => void
  onRoleChange: (role: UserRole) => void
  collapsed: boolean
  onCollapsedChange: (value: boolean) => void
}

export function Sidebar({
  activeRoute,
  activeRole,
  onNavigate,
  onRoleChange,
  collapsed,
  onCollapsedChange,
}: SidebarProps) {
  const visibleItems = NAV_ITEMS.filter(item => item.roles.includes(activeRole))

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-[var(--sidebar)] transition-all duration-200",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
        {!collapsed && (
          <span className="font-semibold text-[var(--foreground)]">CREE Hub</span>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onCollapsedChange(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {visibleItems.map(item => {
          const Icon = item.icon
          const isActive = activeRoute === item.id
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              size="sm"
              className={cn(
                "w-full justify-start",
                collapsed && "justify-center px-0"
              )}
              onClick={() => onNavigate(item.id)}
              aria-label={`Navigate to ${item.label}`}
            >
              <Icon className={cn("h-4 w-4 shrink-0", !collapsed && "mr-2")} />
              {!collapsed && item.label}
            </Button>
          )
        })}
      </nav>

      <div className="border-t border-[var(--border)] p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className={cn("w-full justify-start", collapsed && "justify-center px-0")}
              aria-label="Switch role"
            >
              <User className={cn("h-4 w-4 shrink-0", !collapsed && "mr-2")} />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">Role: {activeRole}</span>
                </>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuLabel>Switch role (demo)</DropdownMenuLabel>
            {(["Public", "Partner", "HQ"] as UserRole[]).map(role => (
              <DropdownMenuItem
                key={role}
                onClick={() => onRoleChange(role)}
              >
                {role}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}
