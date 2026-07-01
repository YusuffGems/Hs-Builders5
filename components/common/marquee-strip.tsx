"use client";

import { useLanguage } from "@/lib/i18n/language-provider";

export function MarqueeStrip() {
  const { t } = useLanguage();
  const items = ["marquee_1","marquee_2","marquee_3","marquee_4","marquee_5","marquee_6"];
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-5 border-y" style={{borderColor:"var(--border)", background:"var(--paper-2)"}}>
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((key, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-8">
            <span className="text-xs font-semibold uppercase tracking-[.2em]" style={{color:"var(--ink-2)"}}>
              {t(key)}
            </span>
            <span className="h-1 w-1 rounded-full" style={{background:"var(--gold)"}} />
          </span>
        ))}
      </div>
    </div>
  );
}
