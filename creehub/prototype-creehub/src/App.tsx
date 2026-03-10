import { useState, useCallback, useEffect, lazy, Suspense } from "react"
import { seedData } from "@/data/seed"
import type { AppData, Project, UserRole } from "@/data/types"
import { AppShell } from "@/components/layout/AppShell"
import { Home } from "@/pages/Home"
import { Portfolio } from "@/pages/Portfolio"
import { Projects } from "@/pages/Projects"
import { ProjectDetail } from "@/pages/ProjectDetail"
import { Configurator } from "@/pages/Configurator"
import { Knowledge } from "@/pages/Knowledge"
import { Companies } from "@/pages/Companies"
import { Users } from "@/pages/Users"
import { Profile } from "@/pages/Profile"
import { GlobalSearch } from "@/pages/GlobalSearch"
import { CreateProjectModal } from "@/features/create-project/CreateProjectModal"
import { BackgroundCheckModal } from "@/features/background-check/BackgroundCheckModal"

// Lazy load Network - it uses react-simple-maps which may cause load issues
const Network = lazy(() => import("./pages/Network").then(m => ({ default: m.Network })))

function App() {
  const [data, setData] = useState<AppData>(() => {
    try {
      return seedData()
    } catch (e) {
      console.error("Seed data failed:", e)
      return { companies: [], users: [], projects: [], knowledgeItems: [], academyPaths: [], configuratorFiles: [], activityEvents: [], backgroundCheckReports: [] }
    }
  })
  const [activeRoute, setActiveRoute] = useState("home")
  const [activeRole, setActiveRole] = useState<UserRole>("Partner")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchActive, setSearchActive] = useState(false)
  const [isBrainOpen, setIsBrainOpen] = useState(false)
  const [brainSeedMessage, setBrainSeedMessage] = useState<string | null>(null)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [createProjectOpen, setCreateProjectOpen] = useState(false)
  const [backgroundCheckOpen, setBackgroundCheckOpen] = useState(false)
  const [backgroundCheckCompany, setBackgroundCheckCompany] = useState<AppData["companies"][0] | undefined>()
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set())
  const [theme, setTheme] = useState<"light" | "dark">("light")

  const handleBrainSeedClear = useCallback(() => setBrainSeedMessage(null), [])

  const applyTheme = (t: "light" | "dark") => {
    setTheme(t)
    document.documentElement.setAttribute("data-theme", t)
  }

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q)
    setSearchActive(true)
    setActiveRoute("search")
  }

  const handleNavigate = (route: string) => {
    setActiveRoute(route)
    if (route !== "search") setSearchActive(false)
  }

  const handleAddProject = useCallback((input: Omit<Project, "id" | "createdAt" | "updatedAt" | "participants" | "isActive">) => {
    const now = new Date().toISOString().slice(0, 10)
    const project: Project = {
      ...input,
      id: `pr-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
      participants: [],
      isActive: input.status === "Active",
    }
    setData(prev => ({ ...prev, projects: [project, ...prev.projects] }))
    setCreateProjectOpen(false)
  }, [])

  const handleLinkFile = useCallback((fileId: string, projectId: string) => {
    setData(prev => ({
      ...prev,
      configuratorFiles: prev.configuratorFiles.map(f =>
        f.id === fileId
          ? {
              ...f,
              linkedProjectId: projectId,
              metrics: { ...f.metrics, linked: true },
            }
          : f
      ),
    }))
  }, [])

  const handleBackgroundCheckComplete = useCallback((report: AppData["backgroundCheckReports"][0]) => {
    setData(prev => ({
      ...prev,
      backgroundCheckReports: [...prev.backgroundCheckReports, report],
    }))
  }, [])

  const handleBookmarkToggle = useCallback((id: string) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const handleInviteUser = useCallback(() => {
    const newUser = {
      id: `u-${Date.now()}`,
      name: "Invited User",
      email: `invited-${Date.now()}@example.com`,
      role: "Partner" as UserRole,
      status: "Active" as const,
      lastLogin: new Date().toISOString().slice(0, 10),
      rights: ["projects", "knowledge"],
    }
    setData(prev => ({ ...prev, users: [...prev.users, newUser] }))
  }, [])

  const selectedProject = selectedProjectId
    ? (data.projects.find(p => p.id === selectedProjectId) ?? null)
    : null

  const renderPage = () => {
    if (searchActive) {
      return (
        <GlobalSearch
          query={searchQuery}
          data={data}
          onNavigate={handleNavigate}
          onOpenProject={id => { setSelectedProjectId(id); setActiveRoute("projects"); setSearchActive(false); }}
          onClose={() => setSearchActive(false)}
        />
      )
    }
    switch (activeRoute) {
      case "home":
        return (
          <Home
            data={data}
            onNavigate={handleNavigate}
            onOpenCreateProject={() => setCreateProjectOpen(true)}
            onOpenProjectDetail={id => setSelectedProjectId(id)}
            onBrainAsk={msg => { setBrainSeedMessage(msg); setIsBrainOpen(true); }}
          />
        )
      case "portfolio":
        return (
          <Portfolio
            data={data}
            onOpenProjectDetail={id => setSelectedProjectId(id)}
          />
        )
      case "projects":
        return (
          <Projects
            data={data}
            onOpenProjectDetail={id => setSelectedProjectId(id)}
            onOpenCreateProject={() => setCreateProjectOpen(true)}
          />
        )
      case "configurator":
        return (
          <Configurator
            data={data}
            onLinkFile={handleLinkFile}
            onBrainAsk={msg => { setBrainSeedMessage(msg); setIsBrainOpen(true); }}
          />
        )
      case "knowledge":
        return (
          <Knowledge
            data={data}
            bookmarkedIds={bookmarkedIds}
            onBookmarkToggle={handleBookmarkToggle}
            onBrainAsk={msg => { setBrainSeedMessage(msg); setIsBrainOpen(true); }}
            isHq={activeRole === "HQ"}
          />
        )
      case "network":
        return (
          <Suspense fallback={<div style={{ padding: 24 }}>Loading...</div>}>
            <Network
              data={data}
              onOpenBackgroundCheck={company => {
                setBackgroundCheckCompany(company)
                setBackgroundCheckOpen(true)
              }}
            />
          </Suspense>
        )
      case "companies":
        return (
          <Companies
            data={data}
            onOpenBackgroundCheck={company => {
              setBackgroundCheckCompany(company)
              setBackgroundCheckOpen(true)
            }}
          />
        )
      case "users":
        return (
          <Users
            data={data}
            onInviteUser={handleInviteUser}
          />
        )
      case "profile":
        return <Profile data={data} />
      default:
        return (
          <Home
            data={data}
            onNavigate={handleNavigate}
            onOpenCreateProject={() => setCreateProjectOpen(true)}
            onOpenProjectDetail={id => setSelectedProjectId(id)}
            onBrainAsk={msg => { setBrainSeedMessage(msg); setIsBrainOpen(true); }}
          />
        )
    }
  }

  return (
    <>
      <AppShell
        activeRoute={activeRoute}
        activeRole={activeRole}
        onNavigate={handleNavigate}
        onRoleChange={setActiveRole}
        sidebarCollapsed={sidebarCollapsed}
        onSidebarCollapsedChange={setSidebarCollapsed}
        onSearchFocus={() => setSearchActive(true)}
        onSearchSubmit={handleSearchSubmit}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        isBrainOpen={isBrainOpen}
        onBrainToggle={() => setIsBrainOpen(!isBrainOpen)}
        brainSeedMessage={brainSeedMessage}
        onBrainSeedClear={handleBrainSeedClear}
        theme={theme}
        onThemeChange={applyTheme}
        data={data}
      >
        {renderPage()}
      </AppShell>

      <ProjectDetail
        project={selectedProject}
        data={data}
        open={!!selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onBrainAsk={msg => { setBrainSeedMessage(msg); setIsBrainOpen(true); setSelectedProjectId(null); }}
      />

      <CreateProjectModal
        open={createProjectOpen}
        onClose={() => setCreateProjectOpen(false)}
        data={data}
        onSave={handleAddProject}
      />

      <BackgroundCheckModal
        open={backgroundCheckOpen}
        onClose={() => { setBackgroundCheckOpen(false); setBackgroundCheckCompany(undefined); }}
        prefilledCompany={backgroundCheckCompany}
        onComplete={handleBackgroundCheckComplete}
      />
    </>
  )
}

export default App
