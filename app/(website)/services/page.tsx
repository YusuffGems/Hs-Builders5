"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaSection } from "@/components/common/cta-section";
import { useLanguage } from "@/lib/i18n/language-provider";
import { services } from "@/data/services";
import { faqs } from "@/data/gallery";

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrowKey="services_hero_eyebrow" titleKey="services_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap divide-y" style={{borderTop:"1px solid var(--border)", borderColor:"var(--border)"}}>
          {services.map((s, i) => {
            const Icon = (Icons as unknown as Record<string,Icons.LucideIcon>)[s.icon] || Icons.Hammer;
            return (
              <motion.div key={s.slug}
                initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
                transition={{delay:i*.06}}>
                <Link href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-6 py-8 transition-opacity hover:opacity-70"
                  style={{borderColor:"var(--border)"}}>
                  <div className="flex items-center gap-8">
                    <span className="display w-10 text-right text-sm font-bold" style={{color:"var(--ink-3)"}}>
                      {String(i+1).padStart(2,"0")}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center border" style={{borderColor:"var(--border)", color:"var(--gold)"}}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="display text-2xl font-bold" style={{color:"var(--ink)"}}>{s.title}</h2>
                      <p className="mt-1 text-sm" style={{color:"var(--ink-3)"}}>{s.shortDescription}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" style={{color:"var(--gold)"}} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
      <FaqAccordion items={faqs} />
      <CtaSection />
    </>
  );
}
