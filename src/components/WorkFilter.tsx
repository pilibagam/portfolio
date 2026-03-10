"use client";

import { useState, useMemo } from "react";
import { ProjectCard } from "./ProjectCard";
import type { ProjectMeta, WorkTag } from "@/types";

interface WorkFilterProps {
  projects: ProjectMeta[];
}

export function WorkFilter({ projects }: WorkFilterProps) {
  const [activeTag, setActiveTag] = useState<WorkTag>("All");

  const availableTags = useMemo(() => {
    const uniqueTags = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => uniqueTags.add(t)));
    return ["All", ...Array.from(uniqueTags).sort()];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeTag === "All") return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [activeTag, projects]);

  return (
    <>
      {/* Filter bar */}
      <div
        className="flex flex-wrap gap-2 mb-10"
        role="group"
        aria-label="Filter projects by category"
      >
        {availableTags.map((tag) => {
          const count =
            tag === "All"
              ? projects.length
              : projects.filter((p) => p.tags.includes(tag)).length;

          return (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
              className={`
                px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                ${
                  activeTag === tag
                    ? "bg-accent text-white border-accent"
                    : "bg-surface text-muted border-border hover:border-accent/50 hover:text-foreground"
                }
              `}
            >
              {tag}
              <span
                className={`ml-1.5 text-xs ${activeTag === tag ? "text-white/70" : "text-muted/60"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects grid */}
      {filtered.length === 0 ? (
        <p className="text-muted text-center py-16">No projects in this category yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="featured" />
          ))}
        </div>
      )}
    </>
  );
}
