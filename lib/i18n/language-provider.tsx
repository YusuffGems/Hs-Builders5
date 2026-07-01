"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { AppLocale, dictionary, locales, rtlLocales } from "./dictionary";

interface LanguageContextValue {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("hs-locale") as AppLocale | null;
    if (stored && (locales as readonly string[]).includes(stored)) {
      setLocaleState(stored);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const isRTL = rtlLocales.includes(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
  }, [locale, mounted]);

  const setLocale = (next: AppLocale) => {
    setLocaleState(next);
    window.localStorage.setItem("hs-locale", next);
  };

  const t = (key: string) => dictionary[locale][key] ?? dictionary.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, isRTL: rtlLocales.includes(locale) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
