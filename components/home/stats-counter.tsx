"use client";

import { motion } from "framer-motion";
import { useAnimatedCounter } from "@/hooks/use-animated-counter";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";

const STATS = [
  { key:"stats_projects", value:siteConfig.projectsCompleted, suffix:"+" },
  { key:"stats_years",    value:siteConfig.yearsExperience,   suffix:"+" },
  { key:"stats_clients",  value:siteConfig.happyClients,      suffix:"+" },
  { key:"stats_team",     value:siteConfig.teamMembers,       suffix:"+" },
];

function Stat({ value, suffix, label, i }: { value:number; suffix:string; label:string; i:number }) {
  const { ref, value: v } = useAnimatedCounter(value);
  return (
    <motion.div ref={ref}
      initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}}
      viewport={{once:true}} transition={{duration:.6, delay:i*.1}}
      className="relative border-r last:border-r-0 px-10 first:pl-0 last:pr-0"
      style={{borderColor:"var(--border)"}}>
      <p className="display text-[3.5rem] font-bold leading-none" style={{color:"var(--gold)"}}>{v}{suffix}</p>
      <p className="mt-3 text-xs uppercase tracking-[.25em]" style={{color:"var(--ink-3)"}}>{label}</p>
    </motion.div>
  );
}

export function StatsCounter() {
  const { t } = useLanguage();
  return (
    <section className="border-y py-16" style={{background:"var(--paper-3)", borderColor:"var(--border)"}}>
      <div className="wrap">
        <div className="grid grid-cols-2 gap-y-12 lg:flex lg:items-center lg:justify-between">
          {STATS.map((s, i) => <Stat key={s.key} value={s.value} suffix={s.suffix} label={t(s.key)} i={i} />)}
        </div>
      </div>
    </section>
  );
}
