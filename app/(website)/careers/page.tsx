"use client";

import Link from "next/link";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { CtaSection } from "@/components/common/cta-section";
import { useLanguage } from "@/lib/i18n/language-provider";
import { jobOpenings } from "@/data/careers";

const PERK_KEYS = ["perk_1","perk_2","perk_3","perk_4","perk_5","perk_6"];

export default function CareersPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero eyebrowKey="careers_hero_eyebrow" titleKey="careers_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px w-10" style={{background:"var(--gold)"}} />
            <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("careers_why_eyebrow")}</span>
          </div>
          <h2 className="display mb-10 text-4xl font-bold" style={{color:"var(--ink)"}}>{t("careers_why_title")}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PERK_KEYS.map((k,i) => (
              <div key={i} className="flex items-center gap-3 border p-4" style={{borderColor:"var(--border)"}}>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{background:"var(--gold)"}} />
                <span className="text-sm" style={{color:"var(--ink-2)"}}>{t(k)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y" style={{background:"var(--paper-2)"}}>
        <div className="wrap">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px w-10" style={{background:"var(--gold)"}} />
            <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("careers_open_eyebrow")}</span>
          </div>
          <h2 className="display mb-10 text-4xl font-bold" style={{color:"var(--ink)"}}>{t("careers_open_title")}</h2>
          <div className="space-y-3">
            {jobOpenings.map(job => (
              <Link key={job.slug} href={`/careers/${job.slug}`}
                className="group flex items-center justify-between gap-4 border p-6 transition-all hover:border-gold-DEFAULT"
                style={{borderColor:"var(--border)", background:"var(--card)"}}>
                <div>
                  <h3 className="display text-xl font-bold" style={{color:"var(--ink)"}}>{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs" style={{color:"var(--ink-3)"}}>
                    <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5"/>{job.department}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5"/>{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5"/>{job.type}</span>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" style={{color:"var(--gold)"}} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
