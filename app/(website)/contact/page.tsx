"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";
import { faqs } from "@/data/gallery";

export default function ContactPage() {
  const { t } = useLanguage();
  const details = [
    { icon:Phone,  labelKey:"contact_call",         value:siteConfig.phone,  href:`tel:${siteConfig.phone}` },
    { icon:Mail,   labelKey:"contact_email_label",   value:siteConfig.email,  href:`mailto:${siteConfig.email}` },
    { icon:MapPin, labelKey:"contact_visit",         value:siteConfig.address, href:"#" },
    { icon:Clock,  labelKey:"contact_hours",         value:t("contact_hours_value"), href:"#" },
  ];
  return (
    <>
      <PageHero eyebrowKey="contact_hero_eyebrow" titleKey="contact_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="display text-2xl font-bold mb-2" style={{color:"var(--ink)"}}>{t("contact_form_heading")}</h2>
            <p className="text-sm mb-8" style={{color:"var(--ink-3)"}}>{t("contact_form_sub")}</p>
            <ContactForm />
          </div>
          <div className="space-y-4">
            {details.map((d, i) => (
              <a key={i} href={d.href}
                className="flex items-start gap-4 border p-5 transition-colors hover:border-gold-DEFAULT block"
                style={{borderColor:"var(--border)", background:"var(--card)"}}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center" style={{background:"var(--gold-dim)"}}>
                  <d.icon className="h-4 w-4" style={{color:"var(--gold)"}} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{color:"var(--gold)"}}>{t(d.labelKey)}</p>
                  <p className="text-sm" style={{color:"var(--ink-2)"}}>{d.value}</p>
                </div>
              </a>
            ))}
            <div className="overflow-hidden" style={{border:"1px solid var(--border)"}}>
              <iframe title="Office Location" src="https://www.google.com/maps?q=Palayamkottai+Tirunelveli&output=embed"
                width="100%" height="220" loading="lazy" className="border-0" />
            </div>
          </div>
        </div>
      </section>
      <FaqAccordion items={faqs.slice(0,4)} />
    </>
  );
}
