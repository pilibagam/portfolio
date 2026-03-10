import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"
import { BrainMessage } from "./BrainMessage"
import { BrainSuggestions } from "./BrainSuggestions"
import type { AppData } from "@/data/types"

const SUGGESTIONS = [
  "Summarize my active projects",
  "Find knowledge about fire regulations",
  "Which partners are in Germany?",
  "Show acoustic design guidelines",
]

function simulateRagResponse(
  query: string,
  data: AppData
): { content: string; sources: { id: string; title: string; relevance: number }[]; related: { type: string; id: string; title: string }[] } {
  const q = query.toLowerCase()
  const sources: { id: string; title: string; relevance: number }[] = []
  const related: { type: string; id: string; title: string }[] = []

  // Project name or ID
  const projectMatch = data.projects.find(
    p => q.includes(p.name.toLowerCase()) || q.includes(p.id)
  )
  if (projectMatch) {
    const partner = data.companies.find(c => c.id === projectMatch.mainPartnerCompanyId)
    sources.push(
      { id: projectMatch.id, title: projectMatch.name, relevance: 95 },
      ...data.knowledgeItems
        .filter(k => k.tags.some(t => projectMatch.country.toLowerCase().includes(t)) || k.category === "Projects")
        .slice(0, 2)
        .map(k => ({ id: k.id, title: k.title, relevance: 70 + Math.floor(Math.random() * 20) }))
    )
    related.push(
      { type: "project", id: projectMatch.id, title: projectMatch.name },
      ...(partner ? [{ type: "company", id: partner.id, title: partner.name }] : [])
    )
    return {
      content: `**${projectMatch.name}** is in ${projectMatch.phase} phase (${projectMatch.status}). Total GFA: ${projectMatch.gfaTotal.toLocaleString()} m², CREE GFA: ${projectMatch.gfaCree.toLocaleString()} m². Main partner: ${partner?.name ?? "Unknown"}. Probability: ${projectMatch.probability}%.\n\nOptional fields not yet filled: expected start/end dates, detailed type of use.`,
      sources,
      related,
    }
  }

  // Fire, acoustic, regulation
  if (q.includes("fire") || q.includes("acoustic") || q.includes("regulation")) {
    const items = data.knowledgeItems.filter(
      k =>
        k.tags.some(t => ["fire", "acoustic", "regulation"].includes(t)) ||
        k.category === "Regulations" ||
        k.category === "Technical Guides"
    )
    items.slice(0, 4).forEach(k => {
      sources.push({ id: k.id, title: k.title, relevance: 75 + Math.floor(Math.random() * 20) })
      related.push({ type: "knowledge", id: k.id, title: k.title })
    })
    return {
      content: `Found ${items.length} relevant articles. Key topics: fire safety standards, acoustic design guidelines, and regulatory compliance. The most relevant documents cover building codes and technical specifications for CREE solutions.`,
      sources: sources.slice(0, 4),
      related: related.slice(0, 3),
    }
  }

  // Partner / company
  if (q.includes("partner") || q.includes("company")) {
    const companies = data.companies.slice(0, 3)
    companies.forEach(c => {
      sources.push({ id: c.id, title: c.name, relevance: 80 })
      related.push({ type: "company", id: c.id, title: c.name })
    })
    const projs = data.projects.filter(p => companies.some(c => c.id === p.mainPartnerCompanyId)).slice(0, 2)
    projs.forEach(p => related.push({ type: "project", id: p.id, title: p.name }))
    return {
      content: `Active partners: ${companies.map(c => c.name).join(", ")}. They have contributed to ${data.projects.filter(p => companies.some(c => c.id === p.mainPartnerCompanyId)).length} projects.`,
      sources,
      related,
    }
  }

  // Default
  const defaultItems = data.knowledgeItems.slice(0, 3)
  defaultItems.forEach(k => {
    sources.push({ id: k.id, title: k.title, relevance: 65 + Math.floor(Math.random() * 25) })
    related.push({ type: "knowledge", id: k.id, title: k.title })
  })
  return {
    content: "I've searched the CREE Hub knowledge base. Here are some relevant results. You can ask for specific projects, partners, or topics like fire safety and regulations.",
    sources,
    related,
  }
}

interface BrainPanelProps {
  data: AppData
  seedMessage: string | null
  onSeedClear: () => void
}

export function BrainPanel({ data, seedMessage, onSeedClear }: BrainPanelProps) {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string; sources?: { id: string; title: string; relevance: number }[]; related?: { type: string; id: string; title: string }[] }[]>([])
  const [input, setInput] = useState("")

  useEffect(() => {
    if (seedMessage) {
      const resp = simulateRagResponse(seedMessage, data)
      setMessages([
        { role: "user", content: seedMessage },
        {
          role: "assistant",
          content: resp.content,
          sources: resp.sources,
          related: resp.related,
        },
      ])
      onSeedClear()
    }
  }, [seedMessage, data, onSeedClear])

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setInput("")
    const resp = simulateRagResponse(trimmed, data)
    setMessages(prev => [
      ...prev,
      { role: "user", content: trimmed },
      {
        role: "assistant",
        content: resp.content,
        sources: resp.sources,
        related: resp.related,
      },
    ])
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto space-y-4 mb-4">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-[var(--muted-foreground)] mb-4">
              Ask about projects, knowledge, or partners.
            </p>
            <BrainSuggestions suggestions={SUGGESTIONS} onSelect={s => setInput(s)} />
          </div>
        )}
        {messages.map((m, i) => (
          <BrainMessage
            key={i}
            role={m.role}
            content={m.content}
            sources={m.sources}
            relatedContent={m.related}
          />
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          placeholder="Ask CREE BrAIn..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
        />
        <Button size="icon" onClick={handleSend} aria-label="Send">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
