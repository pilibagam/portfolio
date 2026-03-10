import { notFound } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

import { getAllArticles, getArticleBySlug } from "@/lib/mdx";
import { TagBadge } from "@/components/TagBadge";
import { mdxComponents } from "@/components/MDXComponents";
import { siteConfig } from "../../../../site.config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getArticleBySlug(slug);
  if (!result) return {};
  const { meta } = result;
  return {
    title: meta.title,
    description: meta.summary,
    alternates: meta.canonicalUrl ? { canonical: meta.canonicalUrl } : undefined,
    openGraph: {
      title: meta.title,
      description: meta.summary,
      type: "article",
      publishedTime: meta.date,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const result = getArticleBySlug(slug);
  if (!result) notFound();

  const { meta, content } = result;
  const formattedDate = format(new Date(meta.date), "MMMM d, yyyy");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mdxOptions: any = {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]],
    },
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      {/* Back link */}
      <Link
        href="/articles"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground
                   transition-colors duration-200 mb-10 group"
      >
        <svg
          className="group-hover:-translate-x-0.5 transition-transform"
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"
        >
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Back to articles
      </Link>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted mb-5">
        <time dateTime={meta.date} className="font-mono">{formattedDate}</time>
        <span>·</span>
        <span>{meta.readingTime}</span>
        {meta.canonicalUrl && (
          <>
            <span>·</span>
            <a
              href={meta.canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Originally published externally ↗
            </a>
          </>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {meta.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
      </div>

      {/* Title */}
      <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-foreground
                     leading-snug mb-4">
        {meta.title}
      </h1>
      <p className="text-lg text-muted leading-relaxed mb-10 border-b border-border/60 pb-10">
        {meta.summary}
      </p>

      {/* MDX */}
      <div className="mdx-prose">
        <MDXRemote
          source={content}
          components={mdxComponents}
          options={mdxOptions}
        />
      </div>

      {/* Author byline */}
      <div className="mt-12 pt-8 border-t border-border/60 flex items-center gap-4">
        <div>
          <p className="font-medium text-foreground text-sm">{siteConfig.name}</p>
          <p className="text-xs text-muted">{siteConfig.role}</p>
        </div>
      </div>
    </article>
  );
}
