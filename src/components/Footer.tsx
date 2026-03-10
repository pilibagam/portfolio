import Link from "next/link";
import { siteConfig } from "../../site.config";

export function Footer() {
  const year = new Date().getFullYear();

  const pageLinks = [
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/articles" },
    { label: "About", href: "/about" },
  ];

  const socialLinks = [
    ...(siteConfig.socials.linkedin
      ? [{ label: "LinkedIn", href: siteConfig.socials.linkedin }]
      : []),
    { label: "Contact", href: `mailto:${siteConfig.email}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <p className="font-display font-medium text-foreground text-lg">
            {siteConfig.name}
          </p>
          <nav className="flex flex-wrap gap-x-10 gap-y-3" aria-label="Footer links">
            {pageLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm text-muted hover:text-foreground transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
            <span className="hidden sm:block w-px h-4 bg-border/50 self-center" />
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-sm text-muted hover:text-foreground transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-12 pt-8 border-t border-border/40 text-sm text-muted">
          <p>© {year} {siteConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}
