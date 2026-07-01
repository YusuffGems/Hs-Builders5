"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";

export function AboutStrip() {
  const { t } = useLanguage();
  return (
    <section className="section-y" style={{background:"var(--paper)"}}>
      <div className="wrap grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] items-center">
        {/* Left — large number + text */}
        <div>
          <motion.div
            initial={{ opacity:0, x:-30 }}
            whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }}
            transition={{ duration:.8 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>
                {t("about_home_eyebrow")}
              </span>
            </div>
            <h2 className="display text-5xl font-bold leading-[1.05] lg:text-6xl"
              style={{color:"var(--ink)"}}>
              {t("about_home_title").split("\n").map((line, i) => (
                <span key={i} className={`block ${i===1?"display-italic text-gold-gradient":""}`}>{line}</span>
              ))}
            </h2>
          </motion.div>
        </div>

        {/* Right — paragraphs + link */}
        <div>
          <motion.div
            initial={{ opacity:0, x:30 }}
            whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }}
            transition={{ duration:.8, delay:.1 }}
          >
            <p className="text-base leading-relaxed" style={{color:"var(--ink-2)"}}>
              {t("about_home_p1")}
            </p>
            <p className="mt-5 text-base leading-relaxed" style={{color:"var(--ink-2)"}}>
              {t("about_home_p2")}
            </p>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t pt-8" style={{borderColor:"var(--border)"}}>
              {[
                [siteConfig.projectsCompleted+"+","Projects"],
                [siteConfig.yearsExperience+"+","Years"],
                [siteConfig.happyClients+"+","Clients"],
              ].map(([val, label], i) => (
                <div key={i}>
                  <p className="display text-3xl font-bold" style={{color:"var(--gold)"}}>{val}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest" style={{color:"var(--ink-3)"}}>{label}</p>
                </div>
              ))}
            </div>

            <Link href="/about"
              className="mt-10 inline-flex items-center gap-2 border-b-2 pb-1 text-sm font-semibold transition-all hover:gap-4"
              style={{borderColor:"var(--gold)", color:"var(--ink)"}}>
              {t("about_home_link")} <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
