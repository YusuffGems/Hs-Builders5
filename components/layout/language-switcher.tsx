"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import type { AppLocale } from "@/lib/i18n/dictionary";

const LANGS: { code: AppLocale; label: string; short: string }[] = [
  { code:"en", label:"English",  short:"EN" },
  { code:"ta", label:"தமிழ்",   short:"TA" },
  { code:"hi", label:"हिन्दी", short:"HI" },
  { code:"ur", label:"اردو",    short:"UR" },
  { code:"ar", label:"العربية", short:"AR" },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = LANGS.find(l => l.code === locale)!;
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 160)}
        className="flex h-9 items-center gap-1.5 px-2.5 text-xs font-semibold"
        style={{ border:"1px solid var(--border)", background:"var(--paper-2)", color:"var(--ink)" }}
        aria-label="Language"
      >
        <Globe className="h-3.5 w-3.5" style={{color:"var(--gold)"}} />
        {current.short}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{opacity:0,y:4,scale:.97}} animate={{opacity:1,y:0,scale:1}}
            exit={{opacity:0,y:4,scale:.97}} transition={{duration:.15}}
            className="absolute right-0 top-full z-50 mt-1 w-36 py-1 shadow-xl"
            style={{background:"var(--card)", border:"1px solid var(--border)"}}>
            {LANGS.map(l => (
              <button
                key={l.code}
                onMouseDown={() => setLocale(l.code)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-sm transition-opacity hover:opacity-70"
                style={{color: l.code===locale ? "var(--gold)" : "var(--ink)"}}>
                {l.label}
                {l.code===locale && <span className="h-1.5 w-1.5 rounded-full" style={{background:"var(--gold)"}} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
