// CREE Hub entity types

export type PartnerType = "License Partner" | "Product Partner" | "Service Partner" | "CREEator";

export type UserRole = "HQ" | "Partner" | "Public";

export type ProjectPhase =
  | "Initial Contact"
  | "Tender"
  | "Planning"
  | "Design"
  | "Construction"
  | "Delivered";

export type ProjectStatus = "Active" | "On Hold" | "Completed";

export type ProjectProbability = 25 | 50 | 75 | 100;

export type KnowledgeCategory =
  | "Projects"
  | "Products"
  | "Solutions"
  | "Sustainability"
  | "Regulations"
  | "Technical Guides";

export type ContentType = "Article" | "Video" | "Document" | "Case Study" | "Whitepaper";

export type AcademyTrack = "User" | "Business";

export type ConfiguratorStatus = "Online" | "Local";

export type ActivityEventType =
  | "Project Update"
  | "New Knowledge"
  | "New Partner"
  | "Configurator File"
  | "User Invite";

export interface Company {
  id: string;
  name: string;
  partnerType: PartnerType;
  country: string;
  city: string;
  coordinates: [number, number];
  website?: string;
  status: "Active" | "Inactive" | "Pending";
  rating?: number;
  specialties: string[];
  certifications: string[];
  employeeCount?: number;
  joinDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId?: string;
  status: "Active" | "Inactive";
  lastLogin: string;
  rights: string[];
}

export interface ProjectParticipant {
  userId: string;
  role: string;
}

export interface Project {
  id: string;
  name: string;
  country: string;
  region: string;
  city: string;
  coordinates: [number, number];
  phase: ProjectPhase;
  status: ProjectStatus;
  typeOfUse: string[];
  gfaTotal: number;
  gfaCree: number;
  createdAt: string;
  updatedAt: string;
  mainPartnerCompanyId: string;
  participants: ProjectParticipant[];
  probability: ProjectProbability;
  isCree: boolean;
  isActive: boolean;
  year?: number;
  imageUrl?: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  category: KnowledgeCategory;
  contentType: ContentType;
  authorUserId: string;
  createdAt: string;
  readTime: number;
  views: number;
  rating: number;
  tags: string[];
  excerpt: string;
  imageUrl?: string;
}

export interface AcademyPath {
  id: string;
  title: string;
  track: AcademyTrack;
  level: number;
  items: string[];
  progress: number;
  certificatesEarned: string[];
}

export interface ConfiguratorFile {
  id: string;
  fileName: string;
  ownerUserId: string;
  companyId: string;
  status: ConfiguratorStatus;
  linkedProjectId?: string;
  lastModified: string;
  sharedByOthers: boolean;
  metrics: {
    linked: boolean;
    viewCount?: number;
    shareCount?: number;
  };
}

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  timestamp: string;
  entityRef: { type: string; id: string };
  label: string;
  colorToken: string;
}

export interface BackgroundCheckReport {
  id: string;
  companyName: string;
  website: string;
  createdAt: string;
  riskFlags: string[];
  esgScore?: number;
  sentiment: string;
  confidence: number;
  hubspotFound: boolean;
}

export interface AppData {
  companies: Company[];
  users: User[];
  projects: Project[];
  knowledgeItems: KnowledgeItem[];
  academyPaths: AcademyPath[];
  configuratorFiles: ConfiguratorFile[];
  activityEvents: ActivityEvent[];
  backgroundCheckReports: BackgroundCheckReport[];
}
