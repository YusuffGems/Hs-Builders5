import { siteConfig } from "@/constants/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logos/logo.png`,
    image: `${siteConfig.url}/images/og-default.jpg`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "37 Alim Nagar, Ambai Main Road, Palayamkottai",
      addressLocality: "Tirunelveli",
      addressRegion: "Tamil Nadu",
      postalCode: "627002",
      addressCountry: "IN",
    },
    sameAs: Object.values(siteConfig.social),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    image: `${siteConfig.url}/images/og-default.jpg`,
    "@id": siteConfig.url,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "37 Alim Nagar, Ambai Main Road, Palayamkottai",
      addressLocality: "Tirunelveli",
      addressRegion: "Tamil Nadu",
      postalCode: "627002",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 8.7139, longitude: 77.7567 },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:30",
    },
    priceRange: "$$",
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
