import type { AppData, Project, Company, UserRole } from "./types";

export function getKpis(data: AppData, _role: UserRole) {
  const activeProjects = data.projects.filter(p => p.status === "Active").length;
  const totalBuiltArea = data.projects
    .filter(p => p.phase === "Delivered")
    .reduce((sum, p) => sum + p.gfaTotal, 0);
  const countriesCount = new Set(data.projects.map(p => p.country)).size;

  return {
    totalPartners: data.companies.filter(c => c.status === "Active").length,
    activeProjects,
    totalBuiltArea,
    countriesCount,
  };
}

/** CREE Network homepage metrics: partners by type, projects under construction / completed with GFA */
export function getNetworkKpis(data: AppData) {
  const activeCompanies = data.companies.filter(c => c.status === "Active");
  const licensePartners = activeCompanies.filter(c => c.partnerType === "License Partner");
  const creeators = activeCompanies.filter(c => c.partnerType === "CREEator");
  const productService = activeCompanies.filter(
    c => c.partnerType === "Product Partner" || c.partnerType === "Service Partner"
  );
  const underConstruction = data.projects.filter(p => p.phase === "Construction");
  const completed = data.projects.filter(p => p.phase === "Delivered");
  const formatGfa = (n: number) =>
    n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${(n / 1000).toFixed(0)}k`;

  return {
    licensePartnersCount: licensePartners.length,
    licensePartnersCountries: new Set(licensePartners.map(c => c.country)).size,
    creeatorsCount: creeators.length,
    creeatorsCountries: new Set(creeators.map(c => c.country)).size,
    productServiceCount: productService.length,
    productServiceCountries: new Set(productService.map(c => c.country)).size,
    underConstructionCount: underConstruction.length,
    underConstructionGfa: underConstruction.reduce((s, p) => s + p.gfaTotal, 0),
    completedCount: completed.length,
    completedGfa: completed.reduce((s, p) => s + p.gfaTotal, 0),
    formatGfa,
  };
}

export function getPipelineCounts(projects: Project[]) {
  const underEvaluation = projects.filter(
    p => p.probability >= 25 && p.probability <= 75 && p.phase !== "Delivered"
  ).length;
  const guaranteed = projects.filter(
    p => p.probability === 100 && p.phase !== "Delivered"
  ).length;
  const underConstruction = projects.filter(p => p.phase === "Construction").length;
  const completed = projects.filter(p => p.phase === "Delivered").length;

  return {
    underEvaluation,
    guaranteed,
    underConstruction,
    completed,
  };
}

/** Pipeline counts + GFA for analytics dashboard */
export function getPipelineWithGfa(projects: Project[]) {
  const underEval = projects.filter(
    p => p.probability >= 25 && p.probability <= 75 && p.phase !== "Delivered"
  );
  const guaranteed = projects.filter(
    p => p.probability === 100 && p.phase !== "Delivered"
  );
  const underConstruction = projects.filter(p => p.phase === "Construction");
  const completed = projects.filter(p => p.phase === "Delivered");
  const formatGfa = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return {
    underEvaluationCount: underEval.length,
    underEvaluationGfa: underEval.reduce((s, p) => s + p.gfaTotal, 0),
    guaranteedCount: guaranteed.length,
    guaranteedGfa: guaranteed.reduce((s, p) => s + p.gfaTotal, 0),
    underConstructionCount: underConstruction.length,
    underConstructionGfa: underConstruction.reduce((s, p) => s + p.gfaTotal, 0),
    completedCount: completed.length,
    completedGfa: completed.reduce((s, p) => s + p.gfaTotal, 0),
    formatGfa,
  };
}

/** GFA by phase for bar chart */
export function getGfaByPhase(projects: Project[]) {
  const phases = ["Initial Contact", "Tender", "Planning", "Design", "Construction", "Delivered"];
  return phases.map(phase => ({
    phase,
    gfa: projects.filter(p => p.phase === phase).reduce((s, p) => s + p.gfaTotal, 0),
    count: projects.filter(p => p.phase === phase).length,
  }));
}

/** Project types (typeOfUse) aggregated by phase for table; each project counted once (first type) */
export function getProjectsByTypeAndPhase(projects: Project[], phaseFilter: string) {
  const filtered =
    phaseFilter === "All"
      ? projects
      : projects.filter(p => p.phase === phaseFilter);
  const byType: Record<string, { count: number; gfa: number }> = {};
  for (const p of filtered) {
    const t = p.typeOfUse?.[0] ?? "Other";
    if (!byType[t]) byType[t] = { count: 0, gfa: 0 };
    byType[t].count += 1;
    byType[t].gfa += p.gfaTotal;
  }
  const total = filtered.length;
  return Object.entries(byType)
    .map(([typeOfUse, { count, gfa }]) => ({
      typeOfUse,
      count,
      gfa,
      pct: total ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);
}

/** Pipeline projects by country for table */
export function getPipelineByCountry(projects: Project[], phaseFilter: string) {
  const filtered =
    phaseFilter === "All"
      ? projects
      : projects.filter(p => p.phase === phaseFilter);
  const byCountry: Record<string, { count: number; gfa: number }> = {};
  for (const p of filtered) {
    const c = p.country || "Unknown";
    if (!byCountry[c]) byCountry[c] = { count: 0, gfa: 0 };
    byCountry[c].count += 1;
    byCountry[c].gfa += p.gfaTotal;
  }
  const total = filtered.length;
  return Object.entries(byCountry)
    .map(([country, { count, gfa }]) => ({
      country,
      count,
      gfa,
      pct: total ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);
}

/** Countries with projects + continent count (rough: EU/NA/Other) for KPI */
export function getCountriesAndContinents(projects: Project[]) {
  const countries = new Set(projects.map(p => p.country)).size;
  const continentSet = new Set(
    projects.map(p => {
      const c = p.country.toLowerCase();
      if (["austria", "germany", "france", "italy", "spain", "netherlands", "portugal", "uk", "united kingdom", "belgium", "switzerland", "poland", "czech", "greece", "romania", "sweden", "norway", "denmark", "finland"].some(x => c.includes(x)))
        return "Europe";
      if (["united states", "usa", "canada", "mexico"].some(x => c.includes(x))) return "North America";
      if (["australia", "japan", "china", "india", "south korea", "singapore", "indonesia", "thailand", "malaysia"].some(x => c.includes(x)))
        return "Asia Pacific";
      return "Other";
    })
  );
  return { countries, continents: continentSet.size };
}

export function getCountryCounts(projects: Project[]) {
  const counts: Record<string, number> = {};
  for (const p of projects) {
    counts[p.country] = (counts[p.country] ?? 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

export function getPartnerTypeDistribution(companies: Company[]) {
  const dist: Record<string, number> = {};
  for (const c of companies) {
    dist[c.partnerType] = (dist[c.partnerType] ?? 0) + 1;
  }
  return Object.entries(dist);
}

export function getProjectsByPhase(projects: Project[]) {
  const phases = ["Initial Contact", "Tender", "Planning", "Design", "Construction", "Delivered"];
  return phases.map(phase => ({
    phase,
    count: projects.filter(p => p.phase === phase).length,
  }));
}

export function getInquiryTrend(projects: Project[]) {
  const byMonth: Record<string, number> = {};
  for (const p of projects) {
    const month = p.createdAt.slice(0, 7);
    byMonth[month] = (byMonth[month] ?? 0) + 1;
  }
  return Object.entries(byMonth)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, count]) => ({ month, count }));
}
