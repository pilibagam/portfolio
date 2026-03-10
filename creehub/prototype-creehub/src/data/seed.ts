import type {
  AppData,
  Company,
  User,
  Project,
  KnowledgeItem,
  AcademyPath,
  ConfiguratorFile,
  ActivityEvent,
} from "./types";

// Country coordinates for realistic placement
const COUNTRIES: Record<string, { coords: [number, number]; cities: string[]; regions: string[] }> = {
  AT: { coords: [14.55, 47.51], cities: ["Vienna", "Graz", "Linz"], regions: ["Vienna", "Styria"] },
  DE: { coords: [10.45, 51.16], cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Stuttgart", "Cologne"], regions: ["Bavaria", "Baden-Württemberg", "North Rhine-Westphalia"] },
  CH: { coords: [8.22, 46.82], cities: ["Zurich", "Geneva", "Basel", "Bern", "Lausanne"], regions: ["Zurich", "Geneva", "Vaud"] },
  IT: { coords: [12.57, 41.87], cities: ["Rome", "Milan", "Turin", "Florence", "Venice"], regions: ["Lombardy", "Lazio", "Tuscany"] },
  ES: { coords: [-3.7, 40.42], cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Bilbao"], regions: ["Madrid", "Catalonia", "Andalusia"] },
  FR: { coords: [2.35, 48.86], cities: ["Paris", "Lyon", "Marseille", "Toulouse", "Nice"], regions: ["Île-de-France", "Provence", "Auvergne-Rhône-Alpes"] },
  NL: { coords: [4.9, 52.37], cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht"], regions: ["North Holland", "South Holland"] },
  SE: { coords: [18.07, 59.33], cities: ["Stockholm", "Gothenburg", "Malmö"], regions: ["Stockholm", "Västra Götaland"] },
  UK: { coords: [-0.13, 51.51], cities: ["London", "Manchester", "Birmingham", "Edinburgh", "Leeds"], regions: ["Greater London", "North West", "Scotland"] },
  US: { coords: [-74.01, 40.71], cities: ["New York", "Los Angeles", "Chicago", "Houston", "San Francisco"], regions: ["California", "New York", "Texas"] },
  CA: { coords: [-79.38, 43.65], cities: ["Toronto", "Vancouver", "Montreal", "Calgary"], regions: ["Ontario", "British Columbia", "Quebec"] },
  BR: { coords: [-46.63, -23.55], cities: ["São Paulo", "Rio de Janeiro", "Belo Horizonte"], regions: ["São Paulo", "Rio de Janeiro"] },
  MX: { coords: [-99.13, 19.43], cities: ["Mexico City", "Guadalajara", "Monterrey"], regions: ["Mexico City", "Jalisco"] },
  JP: { coords: [139.69, 35.69], cities: ["Tokyo", "Osaka", "Yokohama"], regions: ["Kanto", "Kansai"] },
  AU: { coords: [151.21, -33.87], cities: ["Sydney", "Melbourne", "Brisbane"], regions: ["New South Wales", "Victoria"] },
};

const PARTNER_TYPES = ["License Partner", "Product Partner", "Service Partner", "CREEator"] as const;
const PROJECT_PHASES = ["Initial Contact", "Tender", "Planning", "Design", "Construction", "Delivered"] as const;
const PROJECT_STATUSES = ["Active", "On Hold", "Completed"] as const;
const TYPES_OF_USE = ["Residential", "Office", "Retail", "Healthcare", "Education", "Hospitality", "Industrial"];
const KNOWLEDGE_CATEGORIES = ["Projects", "Products", "Solutions", "Sustainability", "Regulations", "Technical Guides"] as const;
const CONTENT_TYPES = ["Article", "Video", "Document", "Case Study", "Whitepaper"] as const;

const COMPANY_PREFIXES = ["CREE", "GreenBuild", "EcoStruct", "Sustainable", "BioArch", "NatureForm", "EcoPartners", "GreenFlow"];
const COMPANY_SUFFIXES = [" GmbH", " AG", " Ltd", " Inc", " Corp", " Solutions", " Partners"];

function id(): string {
  return Math.random().toString(36).slice(2, 11);
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function pickN<T>(arr: readonly T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function dateBetween(start: Date, end: Date): string {
  const t = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  return new Date(t).toISOString().slice(0, 10);
}

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate companies
function generateCompanies(count: number): Company[] {
  const companies: Company[] = [];

  for (let i = 0; i < count; i++) {
    // Ensure unique-but-plausible names without risking infinite loops.
    const baseName = pick(COMPANY_PREFIXES) + pick(COMPANY_SUFFIXES);
    const name = `${baseName} ${i + 1}`;

    const countryCode = pick(Object.keys(COUNTRIES));
    const countryData = COUNTRIES[countryCode]!;
    const city = pick(countryData.cities);
    const coords: [number, number] = [
      countryData.coords[0] + (Math.random() - 0.5) * 2,
      countryData.coords[1] + (Math.random() - 0.5) * 2,
    ];

    companies.push({
      id: `co-${id()}`,
      name,
      partnerType: pick(PARTNER_TYPES),
      country: countryCode,
      city,
      coordinates: coords,
      website: `https://${name.toLowerCase().replace(/\s/g, "")}.com`,
      status: pick(["Active", "Active", "Active", "Inactive", "Pending"]),
      rating: randomInRange(3, 5),
      specialties: pickN(["Fire Safety", "Acoustics", "Sustainability", "Modular", "Timber", "Prefab"], randomInRange(1, 4)),
      certifications: pickN(["BREEAM", "LEED", "Passivhaus", "WELL"], randomInRange(0, 3)),
      employeeCount: randomInRange(10, 500),
      joinDate: dateBetween(new Date(2018, 0), new Date(2024, 11)),
    });
  }
  return companies;
}

// Generate users
function generateUsers(companies: Company[], count: number): User[] {
  const users: User[] = [];
  const hqCount = Math.floor(count * 0.15);
  const partnerCount = count - hqCount - 5;

  for (let i = 0; i < hqCount; i++) {
    users.push({
      id: `u-${id()}`,
      name: `HQ User ${i + 1}`,
      email: `hq${i + 1}@creehub.com`,
      role: "HQ",
      status: "Active",
      lastLogin: dateBetween(new Date(2024, 10), new Date(2025, 2)),
      rights: ["all"],
    });
  }

  const partnerCompanies = companies.filter(c => c.partnerType !== "CREEator").slice(0, 60);
  for (let i = 0; i < partnerCount; i++) {
    const company = pick(partnerCompanies);
    users.push({
      id: `u-${id()}`,
      name: `Partner User ${i + 1}`,
      email: `user${i + 1}@${company.name.toLowerCase().replace(/\s/g, "")}.com`,
      role: "Partner",
      companyId: company.id,
      status: "Active",
      lastLogin: dateBetween(new Date(2024, 8), new Date(2025, 2)),
      rights: ["projects", "knowledge", "configurator", "network"],
    });
  }

  for (let i = 0; i < 5; i++) {
    users.push({
      id: `u-${id()}`,
      name: `Public User ${i + 1}`,
      email: `public${i + 1}@example.com`,
      role: "Public",
      status: "Active",
      lastLogin: dateBetween(new Date(2024, 11), new Date(2025, 2)),
      rights: ["portfolio"],
    });
  }

  return users;
}

// Generate projects
function generateProjects(companies: Company[], users: User[], count: number): Project[] {
  const projects: Project[] = [];
  const partnerCompanies = companies.filter(c => c.partnerType !== "CREEator" && c.status === "Active");
  const years = [2020, 2021, 2022, 2023, 2024];

  for (let i = 0; i < count; i++) {
    const countryCode = pick(Object.keys(COUNTRIES));
    const countryData = COUNTRIES[countryCode]!;
    const city = pick(countryData.cities);
    const region = pick(countryData.regions);
    const phase = pick(PROJECT_PHASES);
    const status = pick(PROJECT_STATUSES);

    let probability: 25 | 50 | 75 | 100;
    if (phase === "Delivered" || status === "Completed") probability = 100;
    else if (phase === "Initial Contact" || phase === "Tender") probability = pick([25, 50]);
    else if (phase === "Planning" || phase === "Design") probability = pick([50, 75]);
    else probability = pick([75, 100]);

    const mainPartner = pick(partnerCompanies);
    const gfaTotal = randomInRange(500, 15000);
    const gfaCree = Math.min(gfaTotal, randomInRange(Math.floor(gfaTotal * 0.3), gfaTotal));
    const participantCount = randomInRange(1, 4);
    const partnerUsers = users.filter(u => u.companyId === mainPartner.id || u.role === "HQ");
    const participants = pickN(partnerUsers, Math.min(participantCount, partnerUsers.length)).map(u => ({
      userId: u.id,
      role: pick(["Lead", "Architect", "Engineer", "Consultant"]),
    }));

    projects.push({
      id: `pr-${id()}`,
      name: `${pick(["Residence", "Office", "School", "Hospital", "Retail Center"])} ${city} ${randomInRange(1, 99)}`,
      country: countryCode,
      region,
      city,
      coordinates: [
        countryData.coords[0] + (Math.random() - 0.5) * 1.5,
        countryData.coords[1] + (Math.random() - 0.5) * 1.5,
      ],
      phase,
      status,
      typeOfUse: pickN(TYPES_OF_USE, randomInRange(1, 2)),
      gfaTotal,
      gfaCree,
      createdAt: dateBetween(new Date(2022, 0), new Date(2025, 1)),
      updatedAt: dateBetween(new Date(2024, 6), new Date(2025, 2)),
      mainPartnerCompanyId: mainPartner.id,
      participants,
      probability,
      isCree: Math.random() > 0.3,
      isActive: status === "Active",
      year: pick(years),
      imageUrl: undefined,
    });
  }
  return projects;
}

// Generate knowledge items
function generateKnowledgeItems(users: User[], count: number): KnowledgeItem[] {
  const items: KnowledgeItem[] = [];
  const hqUsers = users.filter(u => u.role === "HQ");

  const titles = [
    "Fire Safety Regulations Update 2024",
    "Acoustic Design Best Practices",
    "Timber Construction Techniques",
    "Modular Building Standards",
    "Sustainability in Healthcare",
    "CREE Product Overview",
  ];

  for (let i = 0; i < count; i++) {
    const category = pick(KNOWLEDGE_CATEGORIES);
    const contentType = pick(CONTENT_TYPES);
    const tagCount = randomInRange(2, 5);
    items.push({
      id: `kb-${id()}`,
      title: `${pick(titles)} - Part ${randomInRange(1, 10)}`,
      category,
      contentType,
      authorUserId: pick(hqUsers).id,
      createdAt: dateBetween(new Date(2023, 0), new Date(2025, 2)),
      readTime: randomInRange(3, 25),
      views: randomInRange(50, 5000),
      rating: 3.5 + Math.random() * 1.5,
      tags: pickN(["fire", "acoustic", "regulation", "sustainability", "technical", "modular", "timber"], tagCount),
      excerpt: "This article covers essential guidelines and best practices for implementing CREE solutions in modern construction projects.",
    });
  }
  return items;
}

// Generate academy paths
function generateAcademyPaths(knowledgeIds: string[]): AcademyPath[] {
  return [
    { id: "ap-1", title: "CREE Fundamentals", track: "User", level: 1, items: knowledgeIds.slice(0, 5), progress: 60, certificatesEarned: [] },
    { id: "ap-2", title: "Business Partner Onboarding", track: "Business", level: 1, items: knowledgeIds.slice(5, 10), progress: 100, certificatesEarned: ["Partner Certified"] },
    { id: "ap-3", title: "Technical Deep Dive", track: "User", level: 2, items: knowledgeIds.slice(10, 18), progress: 25, certificatesEarned: [] },
  ];
}

// Generate configurator files
function generateConfiguratorFiles(users: User[], companies: Company[], projects: Project[], count: number): ConfiguratorFile[] {
  const files: ConfiguratorFile[] = [];
  const partnerUsers = users.filter(u => u.role === "Partner" && u.companyId);
  const hqUsers = users.filter(u => u.role === "HQ");

  for (let i = 0; i < count; i++) {
    const owner = pick([...partnerUsers, ...hqUsers]);
    const companyId = owner.companyId ?? pick(companies).id;
    const linkedProject = Math.random() > 0.4 ? pick(projects) : undefined;
    const status = pick(["Online", "Online", "Local"]);

    files.push({
      id: `cf-${id()}`,
      fileName: `design_${randomInRange(1000, 9999)}_v${randomInRange(1, 5)}.cree`,
      ownerUserId: owner.id,
      companyId,
      status: status as "Online" | "Local",
      linkedProjectId: linkedProject?.id,
      lastModified: dateBetween(new Date(2024, 6), new Date(2025, 2)),
      sharedByOthers: Math.random() > 0.6,
      metrics: {
        linked: !!linkedProject,
        viewCount: randomInRange(0, 50),
        shareCount: randomInRange(0, 10),
      },
    });
  }
  return files;
}

// Generate activity events
function generateActivityEvents(
  companies: Company[],
  projects: Project[],
  knowledgeItems: KnowledgeItem[],
  configuratorFiles: ConfiguratorFile[],
  count: number
): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  const types = [
    { type: "Project Update" as const, color: "var(--chart-5)" },
    { type: "New Knowledge" as const, color: "var(--chart-3)" },
    { type: "New Partner" as const, color: "var(--chart-1)" },
    { type: "Configurator File" as const, color: "var(--chart-2)" },
    { type: "User Invite" as const, color: "var(--accent)" },
  ];

  for (let i = 0; i < count; i++) {
    const t = pick(types);
    let entityRef: { type: string; id: string };
    let label: string;

    switch (t.type) {
      case "Project Update":
        const p = pick(projects);
        entityRef = { type: "project", id: p.id };
        label = `${p.name} – phase updated to ${p.phase}`;
        break;
      case "New Knowledge":
        const k = pick(knowledgeItems);
        entityRef = { type: "knowledge", id: k.id };
        label = `New: ${k.title}`;
        break;
      case "New Partner":
        const c = pick(companies);
        entityRef = { type: "company", id: c.id };
        label = `${c.name} joined as ${c.partnerType}`;
        break;
      case "Configurator File":
        const f = pick(configuratorFiles);
        entityRef = { type: "configurator", id: f.id };
        label = `File ${f.fileName} modified`;
        break;
      case "User Invite":
        const co = pick(companies);
        entityRef = { type: "company", id: co.id };
        label = `User invited to ${co.name}`;
        break;
      default:
        entityRef = { type: "unknown", id: "unknown" };
        label = "Activity";
    }

    events.push({
      id: `ev-${id()}`,
      type: t.type,
      timestamp: dateBetween(new Date(2025, 1, 1), new Date(2025, 2, 28)),
      entityRef,
      label,
      colorToken: t.color,
    });
  }
  events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  return events;
}

export function seedData(): AppData {
  const companies = generateCompanies(90);
  const users = generateUsers(companies, 55);
  const projects = generateProjects(companies, users, 220);
  const knowledgeItems = generateKnowledgeItems(users, 210);
  const academyPaths = generateAcademyPaths(knowledgeItems.map(k => k.id));
  const configuratorFiles = generateConfiguratorFiles(users, companies, projects, 100);
  const activityEvents = generateActivityEvents(companies, projects, knowledgeItems, configuratorFiles, 120);

  return {
    companies,
    users,
    projects,
    knowledgeItems,
    academyPaths,
    configuratorFiles,
    activityEvents,
    backgroundCheckReports: [],
  };
}

export { COUNTRIES };
