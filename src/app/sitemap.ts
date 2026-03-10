import { MetadataRoute } from "next";
import { getAllProjects, getAllArticles } from "@/lib/mdx";
import { siteConfig } from "../../site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects();
  const articles = getAllArticles();
  const base = siteConfig.siteUrl;

  const staticRoutes = [
    { url: base, lastModified: new Date(), priority: 1 },
    { url: `${base}/work`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/articles`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/about`, lastModified: new Date(), priority: 0.7 },
    { url: `${base}/resume`, lastModified: new Date(), priority: 0.6 },
  ];

  const projectRoutes = projects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: new Date(),
    priority: 0.8,
  }));

  const articleRoutes = articles
    .filter((a) => !a.canonicalUrl)
    .map((a) => ({
      url: `${base}/articles/${a.slug}`,
      lastModified: new Date(a.date),
      priority: 0.7,
    }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
