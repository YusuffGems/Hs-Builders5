"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Service } from "@/types";
import { useLanguage } from "@/lib/i18n/language-provider";

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const { t } = useLanguage();
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] || Icons.Hammer;
  return (
    <motion.div
      initial={{ opacity:0, y:16 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }}
      transition={{ duration:.5, delay: index * .06 }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group flex items-center justify-between gap-6 py-6 transition-all"
        style={{borderBottom:"1px solid var(--border)"}}
      >
        <div className="flex items-center gap-6">
          {/* Big number */}
          <span className="display w-8 text-sm font-bold" style={{color:"var(--ink-3)"}}>
            {String(index+1).padStart(2,"0")}
          </span>
          {/* Icon */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full border transition-all group-hover:border-gold-DEFAULT"
            style={{borderColor:"var(--border)", background:"var(--paper-2)", color:"var(--gold)"}}>
            <Icon className="h-4 w-4" />
          </div>
          {/* Text */}
          <div>
            <h3 className="text-base font-semibold transition-colors group-hover:text-gold-DEFAULT" style={{color:"var(--ink)"}}>
              {service.title}
            </h3>
            <p className="mt-0.5 hidden text-sm sm:block" style={{color:"var(--ink-3)"}}>
              {service.shortDescription.slice(0, 60)}…
            </p>
          </div>
        </div>
        <ArrowUpRight className="h-5 w-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
          style={{color:"var(--gold)"}} />
      </Link>
    </motion.div>
  );
}

export function ServicesPreview() {
  const { t } = useLanguage();
  return (
    <section className="section-y" style={{background:"var(--paper-2)"}}>
      <div className="wrap">
        {/* Header */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-10" style={{background:"var(--gold)"}} />
              <span className="text-xs uppercase tracking-[.3em]" style={{color:"var(--gold)"}}>
                {t("services_eyebrow")}
              </span>
            </div>
            <h2 className="display text-5xl font-bold leading-[1.05] lg:text-6xl" style={{color:"var(--ink)"}}>
              {t("services_title").split("\n").map((l,i) => (
                <span key={i} className={`block ${i===1?"display-italic":""}`}>{l}</span>
              ))}
            </h2>
          </div>
          <Link href="/services"
            className="hidden items-center gap-2 border-b-2 pb-1 text-sm font-semibold transition-all hover:gap-3 lg:flex"
            style={{borderColor:"var(--gold)", color:"var(--ink)"}}>
            {t("services_view_all")}
          </Link>
        </div>

        {/* Service rows */}
        <div>
          {services.map((s, i) => <ServiceRow key={s.slug} service={s} index={i} />)}
        </div>

        <Link href="/services"
          className="mt-10 flex items-center gap-2 border-b-2 pb-1 text-sm font-semibold transition-all hover:gap-3 lg:hidden"
          style={{borderColor:"var(--gold)", color:"var(--ink)"}}>
          {t("services_view_all")}
        </Link>
      </div>
    </section>
  );
}
