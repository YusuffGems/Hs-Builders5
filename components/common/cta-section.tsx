"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";

export function CtaSection() {
  const { t } = useLanguage();
  return (
    <section className="section-y" style={{background:"var(--ink)"}}>
      <div className="wrap grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto] items-end">
        <motion.div
          initial={{opacity:0, y:24}} whileInView={{opacity:1, y:0}}
          viewport={{once:true}} transition={{duration:.7}}>
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10" style={{background:"var(--gold)"}} />
            <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("cta_eyebrow")}</span>
          </div>
          <h2 className="display text-5xl font-bold leading-[1.05] text-white lg:text-7xl">
            {t("cta_title").split("\n").map((l,i) => (
              <span key={i} className={`block ${i===1?"display-italic text-gold-gradient":""}`}>{l}</span>
            ))}
          </h2>
          <p className="mt-6 max-w-md" style={{color:"rgba(255,255,255,0.5)"}}>{t("cta_desc")}</p>
        </motion.div>

        <motion.div
          initial={{opacity:0, y:24}} whileInView={{opacity:1, y:0}}
          viewport={{once:true}} transition={{duration:.7, delay:.2}}
          className="flex flex-col gap-4"
        >
          <Link href="/contact"
            className="group inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white transition-all hover:gap-4"
            style={{background:"var(--gold)"}}>
            {t("cta_primary")} <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center gap-2 border-b pb-1 text-sm font-medium"
            style={{borderColor:"rgba(255,255,255,0.2)", color:"rgba(255,255,255,0.6)"}}>
            {t("cta_secondary")} — {siteConfig.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
