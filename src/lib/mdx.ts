import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ProjectFrontmatter, ArticleFrontmatter, ProjectMeta, ArticleMeta } from "@/types";

const CONTENT_ROOT = path.join(process.cwd(), "content");

// ─────────────────────────────────────────────────────────────────────────────
// Generic helpers
// ─────────────────────────────────────────────────────────────────────────────

function getMdxFiles(dir: string): string[] {
  const fullDir = path.join(CONTENT_ROOT, dir);
  if (!fs.existsSync(fullDir)) return [];
  return fs.readdirSync(fullDir).filter((f) => f.endsWith(".mdx"));
}

function readMdxFile(filePath: string): { frontmatter: Record<string, unknown>; content: string; readingTime: string } {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const rt = readingTime(content);
  return { frontmatter: data, content, readingTime: rt.text };
}

// ─────────────────────────────────────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────────────────────────────────────

export function getAllProjects(): ProjectMeta[] {
  const files = getMdxFiles("projects");
  const projects = files.map((file) => {
    const filePath = path.join(CONTENT_ROOT, "projects", file);
    const { frontmatter, content, readingTime: rt } = readMdxFile(filePath);
    return {
      ...(frontmatter as unknown as ProjectFrontmatter),
      readingTime: rt,
    } as ProjectMeta;
  });

  return projects.sort((a, b) => b.year - a.year);
}

export function getProjectBySlug(slug: string): {
  meta: ProjectMeta;
  content: string;
} | null {
  const files = getMdxFiles("projects");
  const file = files.find((f) => {
    const filePath = path.join(CONTENT_ROOT, "projects", f);
    const { frontmatter } = readMdxFile(filePath);
    return (frontmatter as unknown as ProjectFrontmatter).slug === slug;
  });

  if (!file) return null;

  const filePath = path.join(CONTENT_ROOT, "projects", file);
  const { frontmatter, content, readingTime: rt } = readMdxFile(filePath);

  return {
    meta: { ...(frontmatter as unknown as ProjectFrontmatter), readingTime: rt },
    content,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Articles
// ─────────────────────────────────────────────────────────────────────────────

export function getAllArticles(): ArticleMeta[] {
  const files = getMdxFiles("articles");
  const articles = files
    .map((file) => {
      const filePath = path.join(CONTENT_ROOT, "articles", file);
      const { frontmatter, content, readingTime: rt } = readMdxFile(filePath);
      const fm = frontmatter as unknown as ArticleFrontmatter;
      if (fm.draft) return null;
      return { ...fm, readingTime: rt } as ArticleMeta;
    })
    .filter(Boolean) as ArticleMeta[];

  return articles.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getArticleBySlug(slug: string): {
  meta: ArticleMeta;
  content: string;
} | null {
  const files = getMdxFiles("articles");
  const file = files.find((f) => {
    const filePath = path.join(CONTENT_ROOT, "articles", f);
    const { frontmatter } = readMdxFile(filePath);
    return (frontmatter as unknown as ArticleFrontmatter).slug === slug;
  });

  if (!file) return null;

  const filePath = path.join(CONTENT_ROOT, "articles", file);
  const { frontmatter, content, readingTime: rt } = readMdxFile(filePath);

  return {
    meta: { ...(frontmatter as unknown as ArticleFrontmatter), readingTime: rt },
    content,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TOC — extract headings from MDX source
// ─────────────────────────────────────────────────────────────────────────────

export interface TocEntry {
  id: string;
  text: string;
  level: number;
}

export function extractToc(content: string): TocEntry[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const entries: TocEntry[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].replace(/\*\*|__|`/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
    entries.push({ id, text, level });
  }

  return entries;
}
