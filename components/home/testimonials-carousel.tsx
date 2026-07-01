"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { useLanguage } from "@/lib/i18n/language-provider";

export function TestimonialsCarousel() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const next = useCallback(() => setActive(p => (p+1) % testimonials.length), []);
  useEffect(() => { const iv = setInterval(next, 6000); return () => clearInterval(iv); }, [next]);
  const current = testimonials[active];

  return (
    <section className="section-y" style={{background:"var(--paper-2)"}}>
      <div className="wrap grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr]">
        {/* Left header */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("testimonials_eyebrow")}</span>
            </div>
            <h2 className="display text-4xl font-bold leading-[1.1] lg:text-5xl" style={{color:"var(--ink)"}}>
              {t("testimonials_title").split("\n").map((l,i) => (
                <span key={i} className={`block ${i===1?"display-italic text-gold-gradient":""}`}>{l}</span>
              ))}
            </h2>
          </div>

          {/* Selector tabs */}
          <div className="mt-12 space-y-4">
            {testimonials.map((tm, i) => (
              <button key={tm.id} onClick={() => setActive(i)}
                className="flex w-full items-center gap-4 rounded-none border-l-2 pl-4 text-left transition-all py-2"
                style={{borderColor: i===active ? "var(--gold)" : "var(--border)"}}>
                <div className="h-9 w-9 overflow-hidden rounded-full shrink-0"
                  style={{border:"2px solid", borderColor: i===active ? "var(--gold)" : "var(--border)"}}>
                  <Image src={tm.avatar} alt={tm.name} width={36} height={36} className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{color: i===active ? "var(--ink)" : "var(--ink-3)"}}>{tm.name}</p>
                  <p className="text-xs" style={{color:"var(--ink-3)"}}>{tm.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: large quote */}
        <div className="relative flex flex-col justify-center">
          <div className="display text-[7rem] leading-none select-none" style={{color:"var(--border)"}}>&#8220;</div>
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{opacity:0, y:16}} animate={{opacity:1, y:0}}
              exit={{opacity:0, y:-16}} transition={{duration:.4}}>
              <blockquote className="display text-2xl font-medium italic leading-[1.5] lg:text-3xl" style={{color:"var(--ink)"}}>
                {current.content}
              </blockquote>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-semibold" style={{color:"var(--ink)"}}>{current.name}</p>
                  <p className="text-sm" style={{color:"var(--ink-3)"}}>{current.role}{current.company ? `, ${current.company}` : ""}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({length:5}).map((_,i) => (
                    <Star key={i} className={`h-4 w-4 ${i<current.rating ? "fill-gold text-gold" : ""}`}
                      style={{color: i<current.rating ? "var(--gold)" : "var(--border)"}} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="mt-10 h-px w-full" style={{background:"var(--border)"}}>
            <motion.div className="h-full" style={{background:"var(--gold)"}}
              key={active}
              initial={{width:"0%"}} animate={{width:"100%"}}
              transition={{duration:6, ease:"linear"}} />
          </div>
        </div>
      </div>
    </section>
  );
}
