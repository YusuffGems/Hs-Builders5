"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQItem } from "@/types";
import { useLanguage } from "@/lib/i18n/language-provider";

export function FaqAccordion({ items }: { items: FAQItem[] }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number|null>(0);
  return (
    <section className="section-y" style={{background:"var(--paper-3)"}}>
      <div className="wrap grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.5fr] items-start">
        <div className="lg:sticky lg:top-32">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10" style={{background:"var(--gold)"}} />
            <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>{t("faq_eyebrow")}</span>
          </div>
          <h2 className="display text-4xl font-bold leading-[1.1]" style={{color:"var(--ink)"}}>
            {t("faq_title").split("\n").map((l,i) => (
              <span key={i} className={`block ${i===1?"display-italic text-gold-gradient":""}`}>{l}</span>
            ))}
          </h2>
        </div>
        <div className="space-y-0">
          {items.map((item, i) => (
            <div key={i} style={{borderBottom:"1px solid var(--border)"}}>
              <button
                onClick={() => setOpen(open===i?null:i)}
                className="flex w-full items-start justify-between gap-4 py-6 text-left"
              >
                <span className="font-medium" style={{color: open===i ? "var(--gold)" : "var(--ink)"}}>
                  <span className="display mr-4 text-sm" style={{color:"var(--ink-3)"}}>{String(i+1).padStart(2,"0")}</span>
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: open===i ? 45 : 0 }}
                  transition={{ duration:.2 }}
                  className="mt-0.5 shrink-0 text-xl leading-none"
                  style={{color:"var(--gold)"}}>+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open===i && (
                  <motion.div
                    initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}}
                    exit={{height:0,opacity:0}} transition={{duration:.3,ease:[.23,1,.32,1]}}
                    className="overflow-hidden">
                    <p className="pb-6 text-sm leading-relaxed" style={{color:"var(--ink-2)"}}>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
