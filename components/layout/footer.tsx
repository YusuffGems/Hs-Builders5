"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { siteConfig, footerLinks } from "@/constants/site";
import { useLanguage } from "@/lib/i18n/language-provider";

const socials = [
  {icon:Facebook,href:siteConfig.social.facebook,label:"Facebook"},
  {icon:Instagram,href:siteConfig.social.instagram,label:"Instagram"},
  {icon:Linkedin,href:siteConfig.social.linkedin,label:"LinkedIn"},
  {icon:Twitter,href:siteConfig.social.twitter,label:"Twitter"},
  {icon:Youtube,href:siteConfig.social.youtube,label:"YouTube"},
];

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer style={{background:"var(--ink)"}}>
      {/* Gold rule */}
      <div className="h-0.5 w-full" style={{background:"linear-gradient(to right, var(--gold), transparent 60%)"}} />

      <div className="wrap py-20">
        {/* Brand row */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center text-white font-bold" style={{background:"var(--gold)"}}>HS</div>
              <span className="display text-2xl font-bold text-white">Builders & Interior</span>
            </div>
            <p className="max-w-xs text-sm" style={{color:"rgba(255,255,255,.4)"}}>{t("footer_tagline")}</p>
          </div>
          <div className="flex gap-3">
            {socials.map(({icon:Icon,href,label}) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="flex h-9 w-9 items-center justify-center border transition-all hover:border-gold-DEFAULT"
                style={{borderColor:"rgba(255,255,255,.12)", color:"rgba(255,255,255,.4)"}}>
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-12 border-t pt-12 lg:grid-cols-4"
          style={{borderColor:"rgba(255,255,255,.08)"}}>
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em]" style={{color:"var(--gold)"}}>{t("footer_company")}</p>
            <ul className="space-y-3">
              {footerLinks.company.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-opacity hover:opacity-60" style={{color:"rgba(255,255,255,.5)"}}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em]" style={{color:"var(--gold)"}}>{t("footer_services")}</p>
            <ul className="space-y-3">
              {footerLinks.services.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-opacity hover:opacity-60" style={{color:"rgba(255,255,255,.5)"}}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em]" style={{color:"var(--gold)"}}>{t("footer_contact")}</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm" style={{color:"rgba(255,255,255,.5)"}}>
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{color:"var(--gold)"}} />
                <span>{siteConfig.address}</span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70" style={{color:"rgba(255,255,255,.5)"}}>
                  <Phone className="h-3.5 w-3.5" style={{color:"var(--gold)"}} /> {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-xs transition-opacity hover:opacity-70" style={{color:"rgba(255,255,255,.5)"}}>
                  <Mail className="h-3.5 w-3.5 shrink-0" style={{color:"var(--gold)"}} /> {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em]" style={{color:"var(--gold)"}}>Legal</p>
            <ul className="space-y-3">
              <li><Link href="/privacy-policy" className="text-sm transition-opacity hover:opacity-60" style={{color:"rgba(255,255,255,.5)"}}>{t("footer_privacy")}</Link></li>
              <li><Link href="/terms" className="text-sm transition-opacity hover:opacity-60" style={{color:"rgba(255,255,255,.5)"}}>{t("footer_terms")}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex justify-center py-6">
  <a
    href="https://www.yusuffux.com"
    target="_blank"
    rel="noopener noreferrer"
    className="group rounded-full border border-cyan-400/30 px-8 py-3 text-sm transition-all duration-500 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,.4)]"
  >
    <span className="text-gray-300">
      Crafted & Developed with ❤️ by
    </span>

    <span className="ml-2 font-bold text-cyan-400">
      YusuffGems ↗
    </span>
  </a>
</div>
    </footer>
  );
}
