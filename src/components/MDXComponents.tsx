import { Callout } from "./Callout";
import { ImageGrid } from "./ImageGrid";
import { LightboxImage } from "./LightboxImage";

// ─────────────────────────────────────────────────────────────────────────────
// MDX component map — these replace default HTML elements and add custom ones
// Used by next-mdx-remote in case study and article pages
// ─────────────────────────────────────────────────────────────────────────────

export const mdxComponents = {
  // ── Override default elements ──────────────────────────────────────────────
  h1: ({ children, id }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      id={id}
      className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-foreground
                 mt-16 mb-5 scroll-mt-24"
    >
      {children}
    </h1>
  ),
  h2: ({ children, id }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      id={id}
      className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground
                 mt-16 mb-5 scroll-mt-24"
    >
      {children}
    </h2>
  ),
  h3: ({ children, id }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      id={id}
      className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground
                 mt-10 mb-3 scroll-mt-24"
    >
      {children}
    </h3>
  ),
  h4: ({ children, id }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      id={id}
      className="font-sans text-base font-semibold text-foreground mt-6 mb-2 scroll-mt-24"
    >
      {children}
    </h4>
  ),
  p: ({ children }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-foreground/85 leading-relaxed mb-6 text-base">{children}</p>
  ),
  a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      href={href}
      data-cursor-hover="text"
      {...props}
      className="text-accent border-b border-accent/40 hover:border-accent transition-colors duration-150"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  ul: ({ children }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-outside pl-6 space-y-1.5 mb-5 text-foreground/85">{children}</ul>
  ),
  ol: ({ children }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-outside pl-6 space-y-1.5 mb-5 text-foreground/85">{children}</ol>
  ),
  li: ({ children }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed">{children}</li>
  ),
  blockquote: ({ children }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-accent/50 pl-5 my-6 italic text-muted">
      {children}
    </blockquote>
  ),
  code: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => {
    // Block code (inside pre) gets styled by the pre wrapper
    return (
      <code
        {...props}
        className="font-mono text-sm bg-surface-2 px-1.5 py-0.5 rounded text-foreground/90"
      >
        {children}
      </code>
    );
  },
  pre: ({ children }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-surface border border-border rounded-2xl p-5 overflow-x-auto my-6
                    text-sm font-mono text-foreground/85 leading-relaxed">
      {children}
    </pre>
  ),
  hr: () => <hr className="border-border/50 my-12" />,
  table: ({ children }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th className="text-left font-semibold text-foreground border-b-2 border-border px-4 py-2">
      {children}
    </th>
  ),
  td: ({ children }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td className="text-muted border-b border-border px-4 py-2">{children}</td>
  ),

  // ── Custom components (use in MDX as <Callout> etc.) ──────────────────────
  Callout,
  ImageGrid,

  // ── Convenience: next/image wrapper ───────────────────────────────────────
  Img: ({
    src,
    alt,
    caption,
  }: { src: string; alt: string; caption?: string }) => (
    <figure className="my-8">
      <LightboxImage src={src} alt={alt} caption={caption} />
      {caption && (
        <figcaption className="text-center text-sm text-muted mt-3 font-mono">
          {caption}
        </figcaption>
      )}
    </figure>
  ),
  img: ({ src = "", alt = "" }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // Avoid rendering invalid <img src=""> which can trigger extra page requests
    if (!src) {
      return null;
    }
    return (
      <>
        <LightboxImage src={src} alt={alt} caption={alt} />
        {alt && (
          <span className="mt-1 block text-xs text-muted font-mono">
            {alt}
          </span>
        )}
      </>
    );
  },
};
