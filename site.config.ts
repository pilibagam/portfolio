// ─────────────────────────────────────────────────────────────────────────────
// SITE CONFIGURATION
// Edit this file to personalise the entire site. Nothing else needs changing
// for basic content updates — layout code reads from here.
// ─────────────────────────────────────────────────────────────────────────────

export const siteConfig = {
  // ── Identity ────────────────────────────────────────────────────────────────
  name: "Pilar Barrantes Gamboa",
  role: "Senior Product Designer",
  /** Completes "I design and build {focus}" in the hero */
  focus: "products that feel inevitable.",
  /** Short subhead shown below the hero statement */
  subhead:
    "Senior Product Designer specializing in AI systems and digital ecosystems. Designing intelligent products that connect business goals, human needs, and scalable experiences across sustainability, healthcare, and technology.",
  location: "Vienna, Austria",
  email: "pilibarrantesg@gmail.com",
  phone: "+43 664 1479238",

  // ── Social links (set to empty string "" to hide) ───────────────────────────
  socials: {
    twitter: "https://twitter.com/pilarbarrantes",
    linkedin: "https://linkedin.com/in/pilarbarrantes",
    github: "https://github.com/pilarbarrantes",
    dribbble: "https://dribbble.com/pilarbarrantes",
    readcv: "",
  },

  // ── Home page ───────────────────────────────────────────────────────────────
  /** Show or hide the "Now / Previously" block on the home page */
  showNowSection: true,
  now: {
    currently:
      "Lead UX/UI Designer at CREE Buildings — design strategy for the CREE Hub, a digital ecosystem for sustainable construction.",
    previously:
      "Freelance UX/UI Designer at Matiss Design Studio — digital solutions for Roche, Sanofi, and Boston Scientific.",
  },

  /** Skills for the scrolling marquee (displayed on home hero) */
  marqueeSkills:
    "UX Strategy • AI-enabled Products • Digital Ecosystems • Design Systems • Research • Data Visualization • Human-AI Interaction • Product Thinking • Service Design",

  /** Slugs of projects to feature on the home page (must match /content/projects/*.mdx slug fields) */
  featuredProjectSlugs: [
    "cree-hub",
    "cree-platform",
    "techcheck",
    "breast-cancer-navigation",
  ],

  // ── About page ──────────────────────────────────────────────────────────────
  bio: {
    short:
      "I design AI-enabled products and digital ecosystems that connect business goals, human needs, and intelligent systems.",
    long: `Senior Digital Product Designer with a multidisciplinary background in industrial design, UX strategy, and digital ecosystems. I specialize in designing AI-enabled products and complex digital platforms across sustainability, healthcare, and technology.

I lead product development from research to implementation, including AI-assisted development workflows, intelligent automation, and data-driven platforms. Currently completing an MSc in Digital Economy at WU Vienna with a specialization in Artificial Intelligence and digital ecosystems — my research focuses on human–AI interaction and conversational agents.

I combine product design, systems thinking, and AI-assisted development using tools such as Claude Code and Cursor to prototype and implement intelligent products efficiently. I'm passionate about designing products where AI enhances human decision-making and creates meaningful, scalable experiences.`,
  },

  principles: [
    {
      title: "Clarity over cleverness",
      description:
        "The best solutions feel obvious in hindsight. Cleverness is a smell that something isn't fully understood yet.",
    },
    {
      title: "Constraints are the design",
      description:
        "Every technical, business, or time constraint is also a creative parameter. I work with them, not around them.",
    },
    {
      title: "Details signal intent",
      description:
        "Micro-copy, hover states, empty states — they tell users whether the team cared. I think they matter a lot.",
    },
    {
      title: "Feedback loops over deliverables",
      description:
        "Shipping a polished Figma file means nothing without learning. I push for fast, cheap validation at every stage.",
    },
    {
      title: "Design for the edge, polish for the default",
      description:
        "Error states and edge cases reveal character. I design those first, then make the happy path shine.",
    },
  ],

  skills: [
    "UX strategy",
    "Usability testing",
    "Design thinking",
    "Journey mapping",
    "Service blueprinting",
    "Information architecture",
    "Interaction design",
    "Data visualization",
    "Design systems",
    "Accessibility",
    "Workshop facilitation",
  ],

  tools: [
    "Figma",
    "Miro",
    "Notion",
    "Azure DevOps",
    "Adobe Creative Suite",
    "PrimeNG",
    "Tokens Studio",
    "Claude Code",
    "Cursor",
  ],

  thingsIEnjoy: [
    { label: "Travel", icon: "travel" },
    { label: "Jewelry making", icon: "jewelry" },
    { label: "Photography", icon: "camera" },
    { label: "Books", icon: "book" },
    { label: "AI", icon: "sparkles" },
  ],

  fun: {
    show: true,
    items: [
      "🎤  Speaker at CREE Partner Days (Berlin, Madrid, Stuttgart) — presenting platform strategy and new features.",
      "🏆  Finalist, UX/UI Level-Up Competition at Boston Scientific (2019).",
      "📚  MSc thesis in progress: *Investigating the use of Humor in AI Chatbots for Customer Support*.",
      "🌍  Spanish (Native), English (Fluent), German (Basic).",
    ],
  },

  // ── SEO / Meta ──────────────────────────────────────────────────────────────
  siteUrl: "https://pilarbarrantes.com",
  defaultDescription:
    "Pilar Barrantes Gamboa — Senior Product Designer. AI systems, digital ecosystems, and products that feel inevitable.",
  twitterHandle: "@pilarbarrantes",
} as const;

export type SiteConfig = typeof siteConfig;
