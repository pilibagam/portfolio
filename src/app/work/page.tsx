import type { Metadata } from "next";
import { getAllProjects } from "@/lib/mdx";
import { WorkFilter } from "@/components/WorkFilter";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "../../../site.config";

export const metadata: Metadata = {
  title: "Work",
  description: `Case studies and selected work by ${siteConfig.name} — product design, design systems, and research.`,
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      {/* Header */}
      <SectionHeading
        label="Portfolio"
        title="Work"
        subtitle={`${projects.length} projects across product design, design systems, and research.`}
        className="mb-10"
      />

      {/* Client-side filter + grid */}
      <WorkFilter projects={projects} />
    </div>
  );
}
