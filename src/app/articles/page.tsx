import type { Metadata } from "next";
import { getAllArticles } from "@/lib/mdx";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "../../../site.config";

export const metadata: Metadata = {
  title: "Writing",
  description: `Articles and essays by ${siteConfig.name} on design, process, and product thinking.`,
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  const tags = ["All", ...Array.from(new Set(articles.flatMap((a) => a.tags)))];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <SectionHeading
        label="Writing"
        title="Articles"
        subtitle={`${articles.length} essays on design, process, and the occasional tangent.`}
        className="mb-12"
      />

      {articles.length === 0 ? (
        <p className="text-muted text-center py-16">No articles published yet — check back soon.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
