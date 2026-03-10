// ─────────────────────────────────────────────────────────────────────────────
// RESUME DATA
// Edit this file to update your resume. It renders on /resume and can be
// downloaded as a PDF from /public/resume.pdf.
// ─────────────────────────────────────────────────────────────────────────────

export const resumeData = {
  contact: {
    location: "Vienna, Austria",
    phone: "+43 664 1479238",
    email: "pilibarrantesg@gmail.com",
    linkedin: "https://linkedin.com/in/pilarbarrantes",
    portfolio: "https://pilarbarrantes.com",
    visa: "Red White Red + Residence Holder",
  },

  experience: [
    {
      company: "CREE Buildings",
      role: "Lead UX/UI Designer & Digital Product Specialist",
      period: "April 2021 — Present",
      location: "Remote",
      description:
        "Leading the design strategy and product experience for the CREE Hub, a unified digital ecosystem that integrates project management, data analytics, and the CREE Configurator for sustainable construction.",
      highlights: [
        "Transformed an outdated knowledge platform into the company's single source of truth for all global projects, partners, and client data, improving internal efficiency and collaboration.",
        "Defined product vision and UX roadmap in collaboration with executives, aligning digital initiatives with business goals and partner needs.",
        "Designed and implemented scalable UX/UI systems for complex construction data, improving usability, engagement, and reporting accuracy.",
        "Customized and managed the PrimeNG-based design system, creating and maintaining design tokens to ensure consistency across all CREE digital products.",
        "Delivered iterative MVPs to balance design quality with speed in a fast-changing, agile environment.",
        "Conducted user research, usability testing, and workshops with global partners and internal teams to validate concepts and prioritize features.",
      ],
    },
    {
      company: "Matiss Design Studio",
      role: "Freelance UX/UI Designer and Project Coordinator",
      period: "May 2017 — March 2021",
      location: "Remote",
      description:
        "Designed and coordinated digital solutions for pharmaceutical and healthcare clients including Roche, Sanofi, and Boston Scientific.",
      highlights: [
        "Conducted UX research and service design for a multidisciplinary breast cancer case discussion platform, later developed as Nomad.",
        "Improved digital usability and information architecture for Roche's internal communication systems, reducing time spent locating medical resources.",
        "Managed client relationships and cross-functional collaboration, ensuring design alignment with regulatory and accessibility requirements.",
      ],
    },
    {
      company: "FIFCO",
      role: "Information Technology Analysis Intern",
      period: "November 2020 — December 2020",
      location: "Costa Rica",
      description:
        "Supported in system transformation, business process analysis, and change management initiatives to create business value.",
      highlights: [],
    },
    {
      company: "Breast Cancer Patient Program",
      role: "UX/UI Designer",
      period: "June 2020 — November 2020",
      location: "Costa Rica",
      description:
        "Led business and user experience design for a healthcare platform to streamline patient data management, improving hospital efficiency, in collaboration with Costa Rica University, Roche & Intel.",
      highlights: [],
    },
  ],

  education: [
    {
      institution: "Wirtschaftsuniversität Wien (WU Vienna)",
      degree: "MSc Digital Economy",
      period: "Expected January 2026",
      note: "Specializations: AI, Business Innovation & Digital Ecosystems. Thesis: 'Investigating the use of Humor in AI Chatbots for Customer Support: An Experimental Study on ÖBB Service Failure Responses.' (in progress)",
    },
    {
      institution: "Costa Rica Institute of Technology (ITCR)",
      degree: "BSc Industrial Design Engineering",
      period: "Completed February 2021",
      note: undefined,
    },
  ],

  skills: {
    design: [
      "UX strategy",
      "Usability testing",
      "Design thinking",
      "Journey mapping",
      "Service blueprinting",
      "Stakeholder alignment",
      "MVP design",
      "Information architecture",
      "Interaction design",
      "Data visualization",
      "Accessibility",
      "Responsive design",
      "Design systems",
      "Component libraries",
      "Design tokens",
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
    code: ["HTML / CSS", "React basics", "Tailwind CSS", "Git"],
    languages: ["Spanish (Native)", "English (Fluent)", "German (Basic)"],
    soft: [
      "Empathetic leadership",
      "Adaptability",
      "Analytical thinking",
      "Communication",
      "Resourcefulness",
      "Detail orientation",
      "Sustainability mindset",
    ],
  },

  selectedWork: [
    {
      title: "CREE Hub — Digital Ecosystem",
      description: "Unified digital ecosystem for project management, data analytics, and the CREE Configurator.",
      year: 2025,
    },
    {
      title: "CREE Platform — Knowledge-sharing Network",
      description: "Scalable knowledge hub for sustainable construction with role-based access and networking.",
      year: 2023,
    },
    {
      title: "Nomad — Multidisciplinary Cancer Treatment Consensus",
      description: "Digital tool for healthcare professionals to discuss breast cancer cases and reach therapeutic consensus remotely.",
      year: 2020,
    },
  ],

  participation: [
    {
      title: "Speaker, CREE Buildings' Partner Days",
      detail: "Berlin (2021), Madrid (2024), Stuttgart (2025) — Presented platform strategy, new features, and conducted beta tester strategy.",
    },
    {
      title: "Finalist, UX/UI Level-Up Competition",
      detail: "Boston Scientific Corporation, Costa Rica (2019) — Developed and pitched a digital product.",
    },
    {
      title: "Research & Extension Secretary",
      detail: "Industrial Design Engineering Students Association (2018–2019) — Led sponsorship and collaborations.",
    },
    {
      title: "Finalist, 'Green Certification' Branding Contest",
      detail: "Central American Bank for Economic Integration (2018) — Designed eco-friendly product branding.",
    },
  ],

  links: [
    { label: "Portfolio", url: "https://pilarbarrantes.com" },
    { label: "LinkedIn", url: "https://linkedin.com/in/pilarbarrantes" },
    { label: "GitHub", url: "https://github.com/pilarbarrantes" },
  ],
};

export type ResumeData = typeof resumeData;
