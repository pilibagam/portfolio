import type { Metadata } from "next";
import { siteConfig } from "../../../site.config";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteConfig.name} — ${siteConfig.role} based in Vienna.`,
};

const PROFILE_CHIPS = ["Healthcare", "AI workflows", "Systems design"] as const;

const SKILLS_GROUPS = [
  {
    label: "Strategy & Systems",
    items: [
      "UX strategy",
      "Service blueprinting",
      "Journey mapping",
      "Information architecture",
      "Stakeholder workshops",
      "MVP definition",
    ],
  },
  {
    label: "Product & Interface",
    items: [
      "Interaction design",
      "Design systems",
      "Data visualization",
      "Accessibility",
      "Usability testing",
    ],
  },
  {
    label: "Tools",
    items: [
      "Figma",
      "Tokens Studio",
      "PrimeNG",
      "Miro",
      "Azure DevOps",
      "Claude Code",
      "Cursor",
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <header className="mb-12 sm:mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-accent font-medium">
          About
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-foreground mt-2 mb-3 leading-snug">
          Hi, I&apos;m Pilar 👋
        </h1>
        <p className="text-lg text-muted max-w-[70ch] leading-relaxed">
          I&apos;m a Senior Digital Product Designer based in Vienna, originally from Costa Rica.
        </p>
      </header>

      {/* ── Two-column: profile (left) + content (right) ─────────────────────── */}
      <div className="grid lg:grid-cols-[minmax(0,280px)_1fr] gap-12 lg:gap-16">
        {/* Left: profile block */}
        <aside className="lg:sticky lg:top-28 h-fit space-y-6">
          <div className="p-6 rounded-2xl bg-surface border border-border/80 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <p className="font-display font-medium text-foreground text-lg">
              {siteConfig.name}
            </p>
            <p className="text-sm text-muted mt-1">{siteConfig.role}</p>
            <p className="text-sm text-muted mt-3 flex items-center gap-1.5">
              <span aria-hidden>📍</span> Vienna
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-surface-2 border border-border/60 text-foreground/85"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white
                           font-medium text-sm hover:bg-accent/90 transition-all duration-200
                           focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                Say hello
              </a>
              {siteConfig.socials.linkedin && (
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface border border-border
                             text-foreground font-medium text-sm hover:border-accent/50 transition-all duration-200
                             focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                >
                  LinkedIn ↗
                </a>
              )}
            </div>
          </div>
        </aside>

        {/* Right: main content — stacked sections */}
        <div className="min-w-0 space-y-14">
          {/* Intro paragraph */}
          <section className="space-y-4">
            <div className="space-y-4 max-w-[70ch]">
              <p className="text-foreground/90 leading-relaxed">
                I studied Industrial Design Engineering, which means I didn&apos;t start with
                screens. I started by thinking about how things are built, how systems connect,
                and how people interact with them. That perspective still shapes the way I
                approach digital work today.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                Over the past years, I&apos;ve worked mostly in healthcare, sustainability, and
                operational environments. Many of the products I&apos;ve designed support medical
                teams, factory technicians, or global partner networks. These are tools people
                rely on to do their jobs properly, so clarity and reliability matter.
              </p>
            </div>
          </section>

          <hr className="border-0 h-px bg-border/50" />

          {/* How I Work */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
              How I Work 🤝
            </h2>
            <div className="space-y-4 max-w-[70ch]">
              <p className="text-foreground/90 leading-relaxed">
                I&apos;m comfortable working between business, engineering, and users.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                I like understanding technical constraints early so designs stay realistic. I
                care about business goals because they shape priorities. And I rely on
                research and user feedback to guide decisions.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                In several roles, I&apos;ve been the only designer in a small team. That meant
                facilitating workshops, aligning stakeholders, defining MVPs, and working
                closely with developers from concept to implementation. It also meant making
                practical decisions about scope and timelines.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                I&apos;m not interested in over-designed solutions. I prefer interfaces that
                feel clear and steady, especially in environments where people are under
                pressure.
              </p>
            </div>
          </section>

          <hr className="border-0 h-px bg-border/50" />

          {/* AI & My Workflow */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
              AI & My Workflow 🤖
            </h2>
            <div className="space-y-4 max-w-[70ch]">
              <p className="text-foreground/90 leading-relaxed">
                I&apos;m currently completing an MSc in Digital Economy with a focus on
                Artificial Intelligence and digital ecosystems. My thesis looks at how humor
                influences user experience in AI-powered customer support.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                In my daily work, I use AI tools like Claude Code and Cursor to prototype
                faster, test ideas, and explore different implementation approaches. They help
                reduce repetitive tasks and speed up early iterations.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                They don&apos;t replace thinking or design judgment. They simply make certain
                parts of the process more efficient.
              </p>
            </div>
          </section>

          <hr className="border-0 h-px bg-border/50" />

          {/* Skills */}
          <section className="space-y-6">
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
              Skills 🛠️
            </h2>
            <div className="space-y-6">
              {SKILLS_GROUPS.map((group) => (
                <div key={group.label} className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-muted font-medium">
                    {group.label}
                  </h3>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span
                          className="inline-block px-3 py-1.5 text-sm rounded-lg bg-surface border border-border/60
                                     text-foreground/90 hover:border-accent/30 transition-colors duration-200
                                     focus-within:outline-none focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2"
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-0 h-px bg-border/50" />

          {/* Outside of Work — postcard style */}
          <section>
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-4">
              Outside of Work 🌿
            </h2>
            <div
              className="p-6 sm:p-8 rounded-2xl bg-surface/80 border border-border/60
                         shadow-[0_1px_3px_rgba(0,0,0,0.04)] max-w-[70ch]"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.03)" }}
            >
              <p className="text-foreground/90 leading-relaxed">
                I enjoy making things with my hands.
              </p>
              <p className="text-foreground/90 leading-relaxed mt-3">
                Jewelry and small goldsmithing experiments. Sewing. Photography. Books.
                Traveling when I can.
              </p>
              <p className="text-foreground/90 leading-relaxed mt-3">
                I like learning new tools and techniques, whether digital or physical. That
                curiosity tends to show up in my work as well.
              </p>
            </div>
          </section>

          <hr className="border-0 h-px bg-border/50" />

          {/* What I'm Looking For */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
              What I&apos;m Looking For 🔍
            </h2>
            <div className="space-y-4 max-w-[70ch]">
              <p className="text-foreground/90 leading-relaxed">
                I&apos;m especially interested in working on products related to healthcare,
                public transportation, or thoughtful digital services.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                I would love to be part of a team with strong design maturity, where
                collaboration between designers, engineers, and product managers is taken
                seriously. I enjoy learning from other designers and exchanging perspectives.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                At the end of the day, I care about building useful products in environments
                where quality and responsibility matter.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
