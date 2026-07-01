"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { useLanguage } from "@/lib/i18n/language-provider";

export function ProjectsPreview() {
  const { t } = useLanguage();
  const featured = projects.slice(0, 5);

  return (
    <section className="section-y" style={{background:"var(--paper)"}}>
      <div className="wrap">
        {/* Header */}
        <div className="mb-14 flex items-end justify-between">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("projects_eyebrow")}</span>
            </div>
            <h2 className="display text-5xl font-bold leading-[1.05]" style={{color:"var(--ink)"}}>
              {t("projects_title").split("\n").map((l,i) => (
                <span key={i} className={`block ${i===1?"display-italic text-gold-gradient":""}`}>{l}</span>
              ))}
            </h2>
          </div>
          <Link href="/projects" className="hidden items-center gap-2 border-b-2 pb-1 text-sm font-semibold lg:flex"
            style={{borderColor:"var(--gold)", color:"var(--ink)"}}>
            {t("projects_view_all")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetric grid: 1 large + 2 + 2 */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr_1fr]">
          {/* Big card */}
          <motion.div
            initial={{opacity:0, scale:.96}} whileInView={{opacity:1, scale:1}}
            viewport={{once:true}} transition={{duration:.7}}
            className="lg:row-span-2"
          >
            <Link href={`/projects/${featured[0].slug}`} className="group relative block h-[480px] overflow-hidden rounded-none" data-cursor>
              <Image src={featured[0].coverImage} alt={featured[0].title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <span className="mb-2 text-xs uppercase tracking-[.2em]" style={{color:"var(--gold)"}}>{featured[0].category}</span>
                <h3 className="display text-2xl font-bold text-white">{featured[0].title}</h3>
                <p className="mt-1 text-sm text-white/60">{featured[0].location}</p>
              </div>
            </Link>
          </motion.div>

          {/* 4 smaller cards */}
          {featured.slice(1).map((p, i) => (
            <motion.div key={p.slug}
              initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}}
              viewport={{once:true}} transition={{duration:.5, delay:i*.08}}>
              <Link href={`/projects/${p.slug}`} className="group relative block h-56 overflow-hidden" data-cursor>
                <Image src={p.coverImage} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 p-4">
                  <span className="text-[10px] uppercase tracking-widest" style={{color:"var(--gold)"}}>{p.category}</span>
                  <p className="display text-base font-bold text-white">{p.title}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <Link href="/projects" className="mt-10 flex items-center gap-2 border-b-2 pb-1 text-sm font-semibold lg:hidden"
          style={{borderColor:"var(--gold)", color:"var(--ink)"}}>
          {t("projects_view_all")} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
