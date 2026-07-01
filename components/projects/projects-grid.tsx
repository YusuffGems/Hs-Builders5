"use client";

import { useState } from "react";
import { Project } from "@/types";
import { projectCategories } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { useLanguage } from "@/lib/i18n/language-provider";

const filterKeyMap: Record<string, string> = {
  All:"projects_filter_all", Residential:"projects_filter_residential",
  Commercial:"projects_filter_commercial", Interior:"projects_filter_interior", Renovation:"projects_filter_renovation",
} as unknown as Record<string,string>;

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("All");
  const { t } = useLanguage();
  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {[...projectCategories].map(cat => (
          <button key={cat} onClick={() => setActive(cat)}
            className="border px-5 py-2 text-sm font-medium transition-all"
            style={{
              borderColor: active===cat ? "var(--gold)" : "var(--border)",
              background: active===cat ? "var(--gold)" : "transparent",
              color: active===cat ? "white" : "var(--ink-2)",
            }}>
            {t(filterKeyMap[cat] ?? cat)}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p,i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </div>
    </div>
  );
}
