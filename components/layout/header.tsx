"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import {
  ChevronDown, MessageCircle, Facebook, Instagram, Linkedin, Youtube,
  Home as HomeIcon, Info, Layers, Building2, Image as ImageIcon,
  Quote, Newspaper, Briefcase, Phone,
} from "lucide-react";
import { navLinks, siteConfig } from "@/constants/site";
// import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "@/lib/i18n/language-provider";

const navMap: Record<string, string> = {
  "/":"nav_home","/about":"nav_about","/services":"nav_services",
  "/projects":"nav_projects","/gallery":"nav_gallery","/testimonials":"nav_testimonials",
  "/blog":"nav_blog","/careers":"nav_careers","/contact":"nav_contact",
};
const serviceSlugMap: Record<string, string> = {
  "residential-construction":"nav_service_residential",
  "commercial-construction":"nav_service_commercial",
  "interior-design":"nav_service_interior",
  "renovation-remodeling":"nav_service_renovation",
  "architecture-planning":"nav_service_architecture",
  "turnkey-projects":"nav_service_turnkey",
};
const socials = [
  {icon:Facebook,href:siteConfig.social.facebook,label:"Facebook"},
  {icon:Instagram,href:siteConfig.social.instagram,label:"Instagram"},
  {icon:Linkedin,href:siteConfig.social.linkedin,label:"LinkedIn"},
  {icon:Youtube,href:siteConfig.social.youtube,label:"YouTube"},
];

// Icon for every top-level header link, so ALL of them can live directly in
// the floating bar — no "More" button, no hidden overflow sheet.
const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "/": HomeIcon,
  "/about": Info,
  "/services": Layers,
  "/projects": Building2,
  "/gallery": ImageIcon,
  "/testimonials": Quote,
  "/blog": Newspaper,
  "/careers": Briefcase,
  "/contact": Phone,
};

export function Header() {
  const [atTop, setAtTop] = useState(true);
  const [mega, setMega] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const { t } = useLanguage();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    setAtTop(y < 16);
  });

  const isTabActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40"
        style={{
          background: atTop ? "transparent" : "var(--glass)",
          backdropFilter: atTop ? "none" : "blur(24px) saturate(1.5)",
          borderBottom: atTop ? "none" : "1px solid var(--border)",
          transition: "background .4s, border .4s",
        }}
      >
        <div className="wrap flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-8 w-8 items-center justify-center text-white text-sm font-bold"
              style={{background:"var(--gold)"}}>HS</div>
            <div className="leading-none">
              <p className="text-xs font-bold uppercase tracking-[.15em]" style={{color:"var(--ink)"}}>Builders</p>
              <p className="text-[9px] uppercase tracking-[.2em]" style={{color:"var(--ink-3)"}}>& Interior</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <div key={link.href} className="relative"
                onMouseEnter={() => link.children && setMega(link.label)}
                onMouseLeave={() => link.children && setMega(null)}>
                <Link href={link.href}
                  className="flex items-center gap-1 px-3.5 py-2 text-sm transition-colors hover:opacity-70"
                  style={{color:"var(--ink)"}}>
                  {t(navMap[link.href] ?? link.label)}
                  {link.children && <ChevronDown className="h-3 w-3" />}
                </Link>
                <AnimatePresence>
                  {link.children && mega === link.label && (
                    <motion.div
                      initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:6}}
                      transition={{duration:.18}}
                      className="absolute left-0 top-full w-64 pt-3 z-50">
                      <div className="p-2 shadow-xl" style={{background:"var(--card)", border:"1px solid var(--border)"}}>
                        {link.children.map((child) => {
                          const slug = child.href.split("/").pop() ?? "";
                          return (
                            <Link key={child.href} href={child.href}
                              className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:opacity-70"
                              style={{color:"var(--ink)"}}>
                              <span className="h-px w-3" style={{background:"var(--gold)"}} />
                              {t(serviceSlugMap[slug] ?? child.label)}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex gap-2 border-r pr-3 mr-1" style={{borderColor:"var(--border)"}}>
              {socials.map(({icon:Icon,href,label}) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="transition-opacity hover:opacity-60" style={{color:"var(--ink-3)"}}>
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
            <a href={`https://wa.me/${siteConfig.phone.replace(/\D/g,"")}`} target="_blank" rel="noopener noreferrer"
              className="flex h-7 w-7 items-center justify-center rounded-full transition-opacity hover:opacity-70"
              style={{background:"#25D366", color:"white"}} aria-label="WhatsApp">
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
            <LanguageSwitcher />
            {/* <ThemeToggle /> */}
            <Link href="/contact"
              className="px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-80"
              style={{background:"var(--ink)"}}>
              {t("cta_quote")}
            </Link>
          </div>

          {/* Mobile: logo + language only — full nav lives in the floating tab bar below */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            {/* <ThemeToggle /> */}
          </div>
        </div>
      </header>

      {/* Floating iOS-style bottom tab bar (mobile only) — every header link, sliding pill, no overflow */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex justify-center lg:hidden"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 14px)" }}
      >
        <div
          className="no-scrollbar flex max-w-[94vw] items-center gap-0.5 overflow-x-auto rounded-full px-1.5 py-1.5 shadow-xl"
          style={{
            background: "var(--glass)",
            backdropFilter: "blur(24px) saturate(1.5)",
            border: "1px solid var(--border)",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {navLinks.map((link) => {
            const active = isTabActive(link.href);
            const Icon = iconMap[link.href] ?? HomeIcon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-full px-3 py-2"
                style={{ color: active ? "#fff" : "var(--ink-3)" }}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--ink)" }}
                    transition={{ type: "spring", stiffness: 700, damping: 38, mass: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex flex-col items-center gap-0.5">
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                  <span className="whitespace-nowrap text-[9px] font-medium leading-none">
                    {t(navMap[link.href] ?? link.label)}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Hide the scrollbar on the floating bar without needing a global stylesheet */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </>
  );
}