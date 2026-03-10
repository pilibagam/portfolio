import { useState } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FilterBar } from "@/components/shared/FilterBar"
import { SearchInput } from "@/components/shared/SearchInput"
import { TagPill } from "@/components/shared/TagPill"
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
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Bookmark, BookmarkCheck, Plus, Brain, PenLine } from "lucide-react"
import { format } from "date-fns"
import type { KnowledgeItem } from "@/data/types"
import type { AppData } from "@/data/types"

const CATEGORIES = ["Projects", "Products", "Solutions", "Sustainability", "Regulations", "Technical Guides"]
const CONTENT_TYPES = ["Article", "Video", "Document", "Case Study", "Whitepaper"]
const POPULAR = ["fire safety", "acoustics", "sustainability", "modular", "timber"]

interface KnowledgeProps {
  data: AppData
  bookmarkedIds: Set<string>
  onBookmarkToggle: (id: string) => void
  onBrainAsk: (message: string) => void
  isHq: boolean
}

export function Knowledge({
  data,
  bookmarkedIds,
  onBookmarkToggle,
  onBrainAsk,
  isHq,
}: KnowledgeProps) {
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [contentFilter, setContentFilter] = useState("All")
  const [selectedItem, setSelectedItem] = useState<KnowledgeItem | null>(null)
  const [writeOpen, setWriteOpen] = useState(false)

  const filtered = data.knowledgeItems.filter(k => {
    if (categoryFilter !== "All" && k.category !== categoryFilter) return false
    if (contentFilter !== "All" && k.contentType !== contentFilter) return false
    if (search) {
      const q = search.toLowerCase()
      if (
        !k.title.toLowerCase().includes(q) &&
        !k.tags.some(t => t.toLowerCase().includes(q)) &&
        !k.excerpt.toLowerCase().includes(q)
      )
        return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge"
        description="Browse articles, guides, and learning content"
        actions={
          isHq && (
            <Button size="sm" onClick={() => setWriteOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Write Article
            </Button>
          )
        }
      />

      <Tabs defaultValue="knowledge">
        <TabsList>
          <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
          <TabsTrigger value="academy">Academy</TabsTrigger>
        </TabsList>
        <TabsContent value="knowledge" className="mt-4">
          <FilterBar className="mb-4">
            <SearchInput
              placeholder="Search knowledge..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All categories</SelectItem>
                {CATEGORIES.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={contentFilter} onValueChange={setContentFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Content type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All types</SelectItem>
                {CONTENT_TYPES.map(t => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FilterBar>
          <div className="flex gap-2 flex-wrap mb-4">
            {POPULAR.map(p => (
              <TagPill
                key={p}
                label={p}
                selected={search.toLowerCase() === p}
                onClick={() => setSearch(s => (s === p ? "" : p))}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(k => {
              const author = data.users.find(u => u.id === k.authorUserId)
              return (
                <Card key={k.id} className="overflow-hidden">
                  <div
                    className="h-32 bg-gradient-to-br from-[var(--chart-1)]/20 to-[var(--chart-3)]/20"
                  />
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <Badge variant="outline" className="text-xs">
                        {k.contentType}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onBookmarkToggle(k.id)}
                        aria-label={bookmarkedIds.has(k.id) ? "Unbookmark" : "Bookmark"}
                      >
                        {bookmarkedIds.has(k.id) ? (
                          <BookmarkCheck className="h-4 w-4 text-[var(--primary)]" />
                        ) : (
                          <Bookmark className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    <h3 className="font-semibold mt-2 line-clamp-2">{k.title}</h3>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                      {author?.name} · {format(new Date(k.createdAt), "MMM d")} · {k.readTime} min read
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                      {k.views} views · ★ {k.rating.toFixed(1)}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedItem(k)}
                      >
                        Read More
                      </Button>
                      {isHq && (
                        <Button variant="ghost" size="icon-sm" aria-label="Edit">
                          <PenLine className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onBrainAsk(`Tell me about: ${k.title}`)}
                        aria-label="Ask BrAIn"
                      >
                        <Brain className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
        <TabsContent value="academy" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.academyPaths.map(path => (
              <Card key={path.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{path.title}</h3>
                      <p className="text-sm text-[var(--muted-foreground)] mt-1">
                        {path.track} · Level {path.level}
                      </p>
                    </div>
                    <Badge variant="secondary">{path.progress}%</Badge>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-[var(--muted)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--primary)]"
                      style={{ width: `${path.progress}%` }}
                    />
                  </div>
                  <Button variant="outline" size="sm" className="mt-4">
                    Continue
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Academy stats</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-2xl font-bold">42</p>
                  <p className="text-sm text-[var(--muted-foreground)]">Enrolled</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">18</p>
                  <p className="text-sm text-[var(--muted-foreground)]">Completed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-sm text-[var(--muted-foreground)]">Articles read</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-sm text-[var(--muted-foreground)]">Certificates</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!selectedItem} onOpenChange={open => !open && setSelectedItem(null)}>
        <DialogContent onClose={() => setSelectedItem(null)}>
          <DialogHeader>
            <DialogTitle>{selectedItem?.title}</DialogTitle>
            <DialogDescription>
              {selectedItem && (
                <>By {data.users.find(u => u.id === selectedItem.authorUserId)?.name} · {format(new Date(selectedItem.createdAt), "MMM d, yyyy")}</>
              )}
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <p className="text-sm">{selectedItem.excerpt}</p>
              <div className="flex gap-2 flex-wrap">
                {selectedItem.tags.map(t => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => selectedItem && onBrainAsk(`Tell me more about: ${selectedItem.title}`)}>
              Ask BrAIn
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={writeOpen} onOpenChange={setWriteOpen}>
        <DialogContent onClose={() => setWriteOpen(false)}>
          <DialogHeader>
            <DialogTitle>Write Article</DialogTitle>
            <DialogDescription>Create a new knowledge base article</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input placeholder="Article title" />
            </div>
            <div>
              <Label>Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Content Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {CONTENT_TYPES.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Excerpt</Label>
              <Input placeholder="Brief summary" />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setWriteOpen(false)}>Cancel</Button>
            <Button>Publish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
