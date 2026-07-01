import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { LanguageProvider } from "@/lib/i18n/language-provider";
import { CustomCursor, ScrollProgress, LoadingScreen } from "@/components/animations/premium-ui";
import { siteConfig } from "@/constants/site";
import { organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: [
    "construction company Tirunelveli",
    "interior design Tamil Nadu",
    "residential construction",
    "commercial construction",
    "renovation contractor",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Anti-flash theme script - runs before paint */}
        <script dangerouslySetInnerHTML={{ __html: `
(function(){
  try {
    var t = localStorage.getItem('hs-theme');
    var sys = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = t || (sys ? 'dark' : 'light');t
    document.documentElement.classList.add(theme);
    if (theme === 'dark') document.documentElement.classList.remove('light');
    else document.documentElement.classList.remove('dark');
  } catch(e) {
    document.documentElement.classList.add('dark');
  }
})();
        `}} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <ThemeProvider>
            <LoadingScreen />
            <CustomCursor />
            <ScrollProgress />
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
