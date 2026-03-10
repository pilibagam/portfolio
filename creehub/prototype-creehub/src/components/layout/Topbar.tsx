import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, Search, Sun, Moon, Brain } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface TopbarProps {
  onSearchFocus: () => void
  onSearchSubmit: (query: string) => void
  searchQuery: string
  onSearchQueryChange: (q: string) => void
  onBrainToggle: () => void
  isBrainOpen: boolean
  theme: "light" | "dark"
  onThemeChange: (theme: "light" | "dark") => void
  currentUserName?: string
}

export function Topbar({
  onSearchFocus,
  onSearchSubmit,
  searchQuery,
  onSearchQueryChange,
  onBrainToggle,
  isBrainOpen,
  theme,
  onThemeChange,
  currentUserName = "Demo User",
}: TopbarProps) {
  return (
    <header className="flex h-14 items-center gap-4 border-b border-border bg-background px-4">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <Input
            placeholder="Search projects, knowledge, companies..."
            className="pl-9"
            value={searchQuery}
            onChange={e => onSearchQueryChange(e.target.value)}
            onFocus={onSearchFocus}
            onKeyDown={e => {
              if (e.key === "Enter") {
                onSearchSubmit(searchQuery)
              }
            }}
          />
        </div>

        <Button
          variant={isBrainOpen ? "secondary" : "outline"}
          size="sm"
          onClick={onBrainToggle}
          aria-label="Toggle CREE BrAIn"
        >
          <Brain className="h-4 w-4 mr-2" />
          CREE BrAIn
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>

        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full" aria-label="Profile menu">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-[var(--primary)] text-[var(--primary-foreground)]">
                  {currentUserName.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{currentUserName}</p>
                <p className="text-xs text-[var(--muted-foreground)]">demo@creehub.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => {}}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => {}}>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
