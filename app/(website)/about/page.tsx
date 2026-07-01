"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Target, Eye, Users } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { StatsCounter } from "@/components/home/stats-counter";
import { CtaSection } from "@/components/common/cta-section";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";

const VALUES = [
  { icon: Award, tk: "val_quality",       dk: "val_quality_desc" },
  { icon: Target, tk: "val_delivery",      dk: "val_delivery_desc" },
  { icon: Eye,    tk: "val_transparency",  dk: "val_transparency_desc" },
  { icon: Users,  tk: "val_partnership",   dk: "val_partnership_desc" },
];
const TEAM = [
  { img:"https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80", name:"Harish Sundaram", roleKey:"about_team_founder" },
  { img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80", name:"Meena Krishnan",  roleKey:"about_team_design" },
  { img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80", name:"Suresh Babu",     roleKey:"about_team_engineer" },
  { img:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80", name:"Divya Raghavan",  roleKey:"about_team_ops" },
];

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero eyebrowKey="about_hero_eyebrow" titleKey="about_hero_title" />

      {/* Story */}
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap grid grid-cols-1 gap-16 lg:grid-cols-2 items-start">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("about_story_eyebrow")}</span>
            </div>
            <h2 className="display text-4xl font-bold leading-[1.1]" style={{color:"var(--ink)"}}>{t("about_story_title")}</h2>
            <p className="mt-6 text-base leading-relaxed" style={{color:"var(--ink-2)"}}>{t("about_story_p1")}</p>
            <p className="mt-4 text-base leading-relaxed" style={{color:"var(--ink-2)"}}>{t("about_story_p2")}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80"
              alt="HS Builders team" fill className="object-cover" sizes="50vw" />
            {/* Year badge */}
            <div className="absolute bottom-6 left-6 p-5" style={{background:"var(--ink)"}}>
              <p className="display text-4xl font-bold" style={{color:"var(--gold)"}}>Since</p>
              <p className="display text-5xl font-bold text-white">{siteConfig.founded}</p>
            </div>
          </div>
        </div>
      </section>

      <StatsCounter />

      {/* Values */}
      <section className="section-y" style={{background:"var(--paper-2)"}}>
        <div className="wrap">
          <div className="mb-14 text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("about_values_eyebrow")}</span>
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
            </div>
            <h2 className="display text-4xl font-bold" style={{color:"var(--ink)"}}>{t("about_values_title")}</h2>
          </div>
          <div className="grid gap-0 border lg:grid-cols-4" style={{borderColor:"var(--border)"}}>
            {VALUES.map(({icon:Icon,tk,dk}, i) => (
              <motion.div key={i}
                initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
                transition={{delay:i*.08}}
                className="border-r p-8 last:border-r-0" style={{borderColor:"var(--border)"}}>
                <Icon className="mb-5 h-7 w-7" style={{color:"var(--gold)"}} />
                <h3 className="display text-xl font-bold mb-2" style={{color:"var(--ink)"}}>{t(tk)}</h3>
                <p className="text-sm leading-relaxed" style={{color:"var(--ink-2)"}}>{t(dk)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap">
          <div className="mb-14 text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("about_team_eyebrow")}</span>
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
            </div>
            <h2 className="display text-4xl font-bold" style={{color:"var(--ink)"}}>{t("about_team_title")}</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
                viewport={{once:true}} transition={{delay:i*.1}}>
                <div className="relative mb-4 aspect-[3/4] overflow-hidden">
                  <Image src={m.img} alt={m.name} fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="220px" />
                </div>
                <h3 className="display text-lg font-bold" style={{color:"var(--ink)"}}>{m.name}</h3>
                <p className="text-xs uppercase tracking-widest mt-1" style={{color:"var(--gold)"}}>{t(m.roleKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
