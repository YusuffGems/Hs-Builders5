"use client";

import { PageHero } from "@/components/common/page-hero";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { CtaSection } from "@/components/common/cta-section";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrowKey="projects_hero_eyebrow" titleKey="projects_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap"><ProjectsGrid projects={projects} /></div>
      </section>
      <CtaSection />
    </>
  );
}
