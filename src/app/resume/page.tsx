import type { Metadata } from "next";
import Link from "next/link";
import { resumeData } from "../../../resume.data";
import { siteConfig } from "../../../site.config";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name} — ${siteConfig.role} with ${resumeData.experience.length}+ years of experience.`,
};

export default function ResumePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent font-medium">
            Resume
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-foreground mt-2">
            {siteConfig.name}
          </h1>
          <p className="text-muted mt-1">{siteConfig.bio.short}</p>
          {resumeData.contact && (
            <div className="mt-3 space-y-1">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <span>{resumeData.contact.location}</span>
                <a href={`tel:${resumeData.contact.phone}`} className="hover:text-accent transition-colors">
                  {resumeData.contact.phone}
                </a>
                <a href={`mailto:${resumeData.contact.email}`} className="hover:text-accent transition-colors">
                  {resumeData.contact.email}
                </a>
              </div>
              {resumeData.contact.visa && (
                <p className="text-xs text-muted/80">{resumeData.contact.visa}</p>
              )}
            </div>
          )}
        </div>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white
                     font-medium text-sm hover:bg-accent/90 transition-all duration-200 self-start sm:self-auto
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download PDF
        </a>
      </div>

      <div className="space-y-14">
        {/* ── Experience ────────────────────────────────────────────────────── */}
        <section>
          <SectionHeading label="" title="Experience" className="mb-8" />
          <div className="space-y-8">
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="grid sm:grid-cols-[200px_1fr] gap-4">
                {/* Left: period + company meta */}
                <div className="flex-shrink-0">
                  <p className="text-xs font-mono text-muted">{exp.period}</p>
                  <p className="text-xs text-muted mt-1">{exp.location}</p>
                </div>
                {/* Right: content */}
                <div>
                  <h3 className="font-medium text-foreground">
                    {exp.role}
                    <span className="text-muted font-normal"> · {exp.company}</span>
                  </h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">{exp.description}</p>
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex gap-2 text-sm text-foreground/80">
                          <span className="text-accent flex-shrink-0 mt-0.5">→</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Education ─────────────────────────────────────────────────────── */}
        <section className="pt-10 border-t border-border/60">
          <SectionHeading label="" title="Education" className="mb-8" />
          {resumeData.education.map((edu, i) => (
            <div key={i} className="grid sm:grid-cols-[200px_1fr] gap-4">
              <p className="text-xs font-mono text-muted">{edu.period}</p>
              <div>
                <h3 className="font-medium text-foreground">{edu.institution}</h3>
                <p className="text-sm text-muted mt-0.5">{edu.degree}</p>
                {edu.note && <p className="text-sm text-muted/70 mt-1 italic">{edu.note}</p>}
              </div>
            </div>
          ))}
        </section>

        {/* ── Skills ────────────────────────────────────────────────────────── */}
        <section className="pt-10 border-t border-border/60">
          <SectionHeading label="" title="Skills" className="mb-8" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Design</h3>
              <ul className="space-y-1.5">
                {resumeData.skills.design.map((s) => (
                  <li key={s} className="text-sm text-foreground/80">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Tools</h3>
              <ul className="space-y-1.5">
                {resumeData.skills.tools.map((s) => (
                  <li key={s} className="text-sm text-foreground/80">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Code</h3>
              <ul className="space-y-1.5">
                {resumeData.skills.code.map((s) => (
                  <li key={s} className="text-sm text-foreground/80">{s}</li>
                ))}
              </ul>
            </div>
            {resumeData.skills.languages && (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Languages</h3>
                <ul className="space-y-1.5">
                  {resumeData.skills.languages.map((s) => (
                    <li key={s} className="text-sm text-foreground/80">{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {resumeData.skills.soft && resumeData.skills.soft.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Soft Skills</h3>
              <p className="text-sm text-foreground/80">
                {resumeData.skills.soft.join(" · ")}
              </p>
            </div>
          )}
        </section>

        {/* ── Selected Work ─────────────────────────────────────────────────── */}
        <section className="pt-10 border-t border-border/60">
          <SectionHeading label="" title="Selected Work" className="mb-8" />
          <div className="space-y-4">
            {resumeData.selectedWork.map((w, i) => (
              <div key={i} className="flex gap-4 items-start">
                <span className="text-xs font-mono text-muted w-10 flex-shrink-0 mt-0.5">{w.year}</span>
                <div>
                  <h3 className="text-sm font-medium text-foreground">{w.title}</h3>
                  <p className="text-sm text-muted mt-0.5">{w.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link
              href="/work"
              className="text-sm text-accent hover:underline"
            >
              See full case studies →
            </Link>
          </div>
        </section>

        {/* ── Key Projects & Participation ───────────────────────────────────── */}
        {resumeData.participation && resumeData.participation.length > 0 && (
          <section className="pt-10 border-t border-border/60">
            <SectionHeading label="" title="Key Projects & Participation" className="mb-8" />
            <div className="space-y-4">
              {resumeData.participation.map((item, i) => (
                <div key={i}>
                  <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted mt-0.5">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Links ─────────────────────────────────────────────────────────── */}
        <section className="pt-10 border-t border-border/60">
          <SectionHeading label="" title="Links" className="mb-6" />
          <div className="flex flex-wrap gap-4">
            {resumeData.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
