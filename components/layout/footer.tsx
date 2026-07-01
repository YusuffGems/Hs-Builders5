"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { siteConfig, footerLinks } from "@/constants/site";
import { useLanguage } from "@/lib/i18n/language-provider";

const socials = [
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    // NOTE:
// Replace the opening section of your existing Footer.tsx with this background version.
// This uses a premium navy gradient background.

<footer
  className="relative overflow-hidden text-white"
  style={{
    background:
      "linear-gradient(135deg, #1254f0 0%, #111621 50%, #22380a 100%)",
  }}
>
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[180px]" />
    <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-yellow-400/10 blur-[180px]" />
  </div>

  <div className="relative z-10">
    {/* ...keep the rest of your Footer.tsx exactly as it is... */}
  </div>



      {/* CONTENT LAYER (above sticky bg) */}
      <div className="relative bg-transparent">

        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-20 py-28">

          {/* CTA */}
          <div className="mb-24 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-14 shadow-[0_30px_120px_rgba(0,0,0,.6)]">

            <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <span className="text-xs uppercase tracking-[0.35em] text-yellow-400">
                  Premium Construction Studio
                </span>

                <h2 className="mt-6 text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.05] text-white">
                  Build Spaces That
                  <br />
                  Define Luxury
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
                  Architecture, interiors, and construction crafted with precision,
                  elegance, and long-lasting engineering quality.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 px-10 py-4 text-black font-semibold transition hover:scale-105"
              >
                Get Consultation
                <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

            </div>
          </div>

          {/* GRID */}
          <div className="grid gap-16 lg:grid-cols-4">

            {/* BRAND */}
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-yellow-400 to-amber-500 text-black text-2xl font-bold">
                  HS
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white tracking-[-0.02em]">
                    Builders
                  </h3>
                  <p className="text-yellow-400 text-sm tracking-wide">
                    Interior & Construction
                  </p>
                </div>
              </div>

              <p className="mt-8 text-zinc-300 leading-8 max-w-sm">
                {t("footer_tagline")}
              </p>

              {/* SOCIAL */}
              <div className="mt-10 flex gap-4">

                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_25px_rgba(34,211,238,.6)]"
                  >
                    <Icon size={18} />
                  </a>
                ))}

              </div>
            </div>

            {/* LINKS */}
            <div>
              <h4 className="text-sm uppercase tracking-[0.3em] text-white mb-8">
                Company
              </h4>

              <ul className="space-y-5">
                {footerLinks.company.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-zinc-300 hover:text-yellow-400 transition text-[15px] leading-8"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-[0.3em] text-white mb-8">
                Services
              </h4>

              <ul className="space-y-5">
                {footerLinks.services.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-zinc-300 hover:text-yellow-400 transition text-[15px] leading-8"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h4 className="text-sm uppercase tracking-[0.3em] text-white mb-8">
                Contact
              </h4>

              <div className="space-y-6 text-zinc-300">

                <div className="flex gap-3">
                  <MapPin className="text-yellow-400 mt-1" size={18} />
                  <p className="leading-8">{siteConfig.address}</p>
                </div>

                <a className="flex items-center gap-3 hover:text-yellow-400 transition" href={`tel:${siteConfig.phone}`}>
                  <Phone size={18} />
                  {siteConfig.phone}
                </a>

                <a className="flex items-center gap-3 hover:text-yellow-400 transition" href={`mailto:${siteConfig.email}`}>
                  <Mail size={18} />
                  {siteConfig.email}
                </a>

              </div>
            </div>

          </div>

          {/* BOTTOM */}
          <div className="mt-24 border-t border-white/10 pt-10 flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between">

            <p className="text-sm text-zinc-400">
              © {new Date().getFullYear()} Builders & Interior. All Rights Reserved.
            </p>

            <div className="flex gap-8">
              <Link href="/privacy-policy" className="text-sm text-zinc-400 hover:text-yellow-400">
                {t("footer_privacy")}
              </Link>

              <Link href="/terms" className="text-sm text-zinc-400 hover:text-yellow-400">
                {t("footer_terms")}
              </Link>
            </div>

          </div>

          {/* CREDIT */}
          <div className="mt-14 flex justify-center">

            <a
              href="https://www.yusuffux.com"
              target="_blank"
              className="rounded-full border border-cyan-400/20 bg-black/40 backdrop-blur-xl px-8 py-4 text-white transition hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,.35)]"
            >
              Crafted & Designed by{" "}
              <span className="font-bold text-cyan-400">YusuffGems</span>
            </a>

          </div>

        </div>
      </div>

    </footer>
  );
}