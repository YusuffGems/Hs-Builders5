"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";

/* architectural line drawing */
function BlueprintLines() {
  return (
    <svg viewBox="0 0 500 500" fill="none" className="absolute right-0 top-0 h-full w-1/2 opacity-[0.07] dark:opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
      <line x1="0" y1="0" x2="500" y2="500" stroke="currentColor" strokeWidth="0.5"
        style={{strokeDasharray:900,strokeDashoffset:900,animation:"inkDraw 3s ease forwards .5s"}} />
      <line x1="500" y1="0" x2="0" y2="500" stroke="currentColor" strokeWidth="0.5"
        style={{strokeDasharray:900,strokeDashoffset:900,animation:"inkDraw 3s ease forwards .8s"}} />
      <rect x="80" y="80" width="340" height="340" stroke="currentColor" strokeWidth="0.5"
        style={{strokeDasharray:1500,strokeDashoffset:1500,animation:"inkDraw 3s ease forwards 1s"}} />
      <rect x="160" y="160" width="180" height="180" stroke="currentColor" strokeWidth="0.5"
        style={{strokeDasharray:800,strokeDashoffset:800,animation:"inkDraw 2s ease forwards 1.5s"}} />
      <circle cx="250" cy="250" r="200" stroke="currentColor" strokeWidth="0.5"
        style={{strokeDasharray:1300,strokeDashoffset:1300,animation:"inkDraw 3s ease forwards 1.2s"}} />
      <circle cx="250" cy="250" r="100" stroke="currentColor" strokeWidth="0.5"
        style={{strokeDasharray:700,strokeDashoffset:700,animation:"inkDraw 2s ease forwards 1.8s"}} />
      {[1,2,3,4,5,6,7,8].map(i => (
        <line key={i} x1="250" y1="250" x2={250+200*Math.cos(i*Math.PI/4)} y2={250+200*Math.sin(i*Math.PI/4)}
          stroke="currentColor" strokeWidth="0.3"
          style={{strokeDasharray:200,strokeDashoffset:200,animation:`inkDraw 1.5s ease forwards ${1.5+i*0.1}s`}} />
      ))}
    </svg>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });

  const titleLines = t("hero_title").split("\n");
  const stats = [
    { val: `${siteConfig.projectsCompleted}+`, key: "hero_stat_projects" },
    { val: `${siteConfig.yearsExperience}+`, key: "hero_stat_years" },
    { val: `${siteConfig.happyClients}+`, key: "hero_stat_clients" },
  ];

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-paper" style={{background:"var(--paper)"}}>
      {/* Subtle dot grid */}
      <div className="pointer-events-none absolute inset-0"
        style={{backgroundImage:"radial-gradient(circle, var(--border) 1px, transparent 1px)", backgroundSize:"32px 32px", opacity:.6}} />

      {/* Gold horizontal rule accent */}
      <div className="absolute left-0 top-0 h-0.5 w-1/3 opacity-60" style={{background:"var(--gold)"}} />

      <BlueprintLines />

      <div className="wrap relative z-10 flex min-h-screen flex-col justify-between pt-32 pb-16">
        {/* Main headline — giant editorial */}
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: .6 }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-12" style={{background:"var(--gold)"}} />
            <span className="text-xs font-medium uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>
              {t("hero_badge")}
            </span>
          </motion.div>

          <div className="overflow-hidden">
            {titleLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: .9, delay: i * .12, ease: [0.23, 1, 0.32, 1] }}
                className="block"
              >
                <span className={`block display font-black leading-[1] tracking-tight ink ${
                  i === 1 ? "display-italic text-gold-gradient ml-8 lg:ml-16" : ""
                } text-[clamp(3rem,10vw,9rem)]`}>
                  {line}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row: description + CTAs + stats */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-lg">
            <motion.p
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:.6, duration:.7 }}
              className="text-lg leading-relaxed" style={{color:"var(--ink-2)"}}
            >
              {t("hero_sub")}
            </motion.p>
            <motion.div
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:.75, duration:.7 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link href="/contact"
                className="group inline-flex items-center gap-2 rounded-none px-7 py-4 text-sm font-semibold text-white transition-all hover:gap-4"
                style={{background:"var(--ink)"}}>
                {t("hero_cta_primary")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/projects"
                className="inline-flex items-center gap-2 border-b-2 pb-1 text-sm font-medium transition-all hover:gap-3"
                style={{borderColor:"var(--gold)", color:"var(--ink)"}}>
                {t("hero_cta_secondary")}
              </Link>
            </motion.div>
          </div>

          {/* Stat trio */}
          <motion.div
            initial={{ opacity:0, x:20 }}
            animate={{ opacity:1, x:0 }}
            transition={{ delay:.9, duration:.7 }}
            className="flex flex-row gap-8 lg:flex-col lg:justify-end"
          >
            {stats.map((s, i) => (
              <div key={i} className="relative">
                <p className="display text-4xl font-bold" style={{color:"var(--gold)"}}>{s.val}</p>
                <p className="mt-1 text-xs uppercase tracking-widest" style={{color:"var(--ink-3)"}}>{t(s.key)}</p>
                {i < stats.length - 1 && <div className="mt-6 hidden h-px w-8 lg:block" style={{background:"var(--border)"}} />}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0,10,0] }}
        transition={{ duration:2.5, repeat:Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <div className="h-12 w-px" style={{background:"linear-gradient(to bottom, var(--gold), transparent)"}} />
        <span className="text-[10px] uppercase tracking-[.3em]" style={{color:"var(--ink-3)"}}>{t("hero_scroll")}</span>
      </motion.div>
    </section>
  );
}
