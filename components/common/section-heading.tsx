"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/language-provider";

interface Props {
  eyebrow?: string; title: string; description?: string;
  align?: "left"|"center"; className?: string; translate?: boolean;
}
export function SectionHeading({ eyebrow, title, description, align="center", className, translate=false }: Props) {
  const { t } = useLanguage();
  const r = (v?: string) => (v && translate ? t(v) : v);
  const isCenter = align === "center";
  return (
    <div className={`${isCenter?"mx-auto text-center":""} max-w-2xl ${className||""}`}>
      {eyebrow && (
        <motion.div initial={{opacity:0,y:-8}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          className={`mb-4 flex items-center gap-3 ${isCenter?"justify-center":""}`}>
          <span className="h-px w-8" style={{background:"var(--gold)"}} />
          <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{r(eyebrow)}</span>
        </motion.div>
      )}
      <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
        transition={{duration:.7,delay:.1}}
        className="display text-4xl font-bold leading-[1.05] lg:text-5xl" style={{color:"var(--ink)"}}>
        {r(title)}
      </motion.h2>
      {description && (
        <motion.p initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          transition={{duration:.7,delay:.2}}
          className="mt-4 text-base leading-relaxed" style={{color:"var(--ink-2)"}}>
          {r(description)}
        </motion.p>
      )}
    </div>
  );
}
