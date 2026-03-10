import { Sidebar } from "./Sidebar"
import { Topbar } from "./Topbar"
import { RightPanel } from "@/components/shared/RightPanel"
import { BrainPanel } from "@/components/brain/BrainPanel"
import type { UserRole } from "@/data/types"
import type { AppData } from "@/data/types"

interface AppShellProps {
  children: React.ReactNode
  activeRoute: string
  activeRole: UserRole
  onNavigate: (route: string) => void
  onRoleChange: (role: UserRole) => void
  sidebarCollapsed: boolean
  onSidebarCollapsedChange: (value: boolean) => void
  onSearchFocus: () => void
  onSearchSubmit: (query: string) => void
  searchQuery: string
  onSearchQueryChange: (q: string) => void
  isBrainOpen: boolean
  onBrainToggle: () => void
  brainSeedMessage: string | null
  onBrainSeedClear: () => void
  theme: "light" | "dark"
  onThemeChange: (theme: "light" | "dark") => void
  data: AppData
}

export function AppShell({
  children,
  activeRoute,
  activeRole,
  onNavigate,
  onRoleChange,
  sidebarCollapsed,
  onSidebarCollapsedChange,
  onSearchFocus,
  onSearchSubmit,
  searchQuery,
  onSearchQueryChange,
  isBrainOpen,
  onBrainToggle,
  brainSeedMessage,
  onBrainSeedClear,
  theme,
  onThemeChange,
  data,
}: AppShellProps) {
  return (
    <div className="flex h-screen w-full min-w-0 overflow-hidden bg-background text-foreground">
      <Sidebar
        activeRoute={activeRoute}
        activeRole={activeRole}
        onNavigate={onNavigate}
        onRoleChange={onRoleChange}
        collapsed={sidebarCollapsed}
        onCollapsedChange={onSidebarCollapsedChange}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <Topbar
          onSearchFocus={onSearchFocus}
          onSearchSubmit={onSearchSubmit}
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
          onBrainToggle={onBrainToggle}
          isBrainOpen={isBrainOpen}
          theme={theme}
          onThemeChange={onThemeChange}
        />

        <main className="flex-1 min-w-0 overflow-auto p-4 sm:p-6 md:p-8 w-full">
          {children}
        </main>
      </div>

      <RightPanel
        open={isBrainOpen}
        onClose={onBrainToggle}
        title="CREE BrAIn"
      >
        <BrainPanel
          data={data}
          seedMessage={brainSeedMessage}
          onSeedClear={onBrainSeedClear}
        />
      </RightPanel>
    </div>
  )
}
