"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronDown, MessageCircle, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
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

export function Header() {
  // const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mega, setMega] = useState<string|null>(null);
  const prevY = useRef(0);
  const { scrollY } = useScroll();
  const { t } = useLanguage();

 useMotionValueEvent(scrollY, "change", (y) => {
  setAtTop(y < 16);
});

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

          {/* Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            {/* <ThemeToggle /> */}
            <button onClick={() => setMobileOpen(true)} className="p-2" style={{color:"var(--ink)"}} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 z-50 flex flex-col"
            style={{background:"var(--ink)"}}>
            <div className="wrap flex h-16 items-center justify-between">
              <span className="display font-bold text-white">HS Builders</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close" style={{color:"rgba(255,255,255,.6)"}}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="wrap mt-8 flex-1 overflow-y-auto space-y-1">
              {navLinks.map((link, i) => (
                <motion.div key={link.href} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}}
                  transition={{delay:i*.05}}>
                  <Link href={link.href} onClick={() => setMobileOpen(false)}
                    className="block py-4 text-xl font-medium text-white border-b"
                    style={{borderColor:"rgba(255,255,255,.08)"}}>
                    {t(navMap[link.href] ?? link.label)}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="wrap py-8 flex gap-4">
              {socials.map(({icon:Icon,href,label}) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{color:"rgba(255,255,255,.4)"}}>
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
