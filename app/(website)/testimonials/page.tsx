"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { CtaSection } from "@/components/common/cta-section";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrowKey="testimonials_page_eyebrow" titleKey="testimonials_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div key={t.id}
              initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
              transition={{delay:i*.08}}
              className="flex flex-col border p-8" style={{borderColor:"var(--border)", background:"var(--card)"}}>
              <Quote className="mb-4 h-7 w-7" style={{color:"var(--gold)"}} />
              <p className="flex-1 text-base leading-relaxed display italic" style={{color:"var(--ink)"}}>{t.content}</p>
              <div className="mt-6 flex items-center gap-3 border-t pt-5" style={{borderColor:"var(--border)"}}>
                <div className="h-10 w-10 overflow-hidden rounded-full">
                  <Image src={t.avatar} alt={t.name} width={40} height={40} className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{color:"var(--ink)"}}>{t.name}</p>
                  <p className="text-xs" style={{color:"var(--ink-3)"}}>{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({length:5}).map((_,j) => (
                    <Star key={j} className="h-3 w-3" style={{color: j<t.rating ? "var(--gold)" : "var(--border)", fill: j<t.rating ? "var(--gold)" : "none"}} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
