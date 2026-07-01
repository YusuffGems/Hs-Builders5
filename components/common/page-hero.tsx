"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/language-provider";

export function PageHero({ eyebrowKey, titleKey }: { eyebrowKey: string; titleKey: string }) {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden pt-36 pb-24" style={{background:"var(--ink)"}}>
      {/* Dot grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-10"
        style={{backgroundImage:"radial-gradient(circle, rgba(184,150,75,.3) 1px, transparent 1px)", backgroundSize:"28px 28px"}} />
      {/* Gold line top */}
      <div className="absolute left-0 top-0 h-0.5 w-24" style={{background:"var(--gold)"}} />
      <div className="wrap relative z-10">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.5}}
          className="mb-6 flex items-center gap-4">
          <span className="h-px w-10" style={{background:"var(--gold)"}} />
          <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t(eyebrowKey)}</span>
        </motion.div>
        <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}}
          transition={{duration:.8,delay:.1,ease:[.23,1,.32,1]}}
          className="display max-w-4xl text-5xl font-bold text-white leading-[1.05] lg:text-7xl">
          {t(titleKey).split("\n").map((l,i) => (
            <span key={i} className={`block ${i===1?"display-italic text-gold-gradient":""}`}>{l}</span>
          ))}
        </motion.h1>
      </div>
    </section>
  );
}
