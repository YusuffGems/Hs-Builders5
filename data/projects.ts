import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "sunrise-villa",
    title: "Sunrise Villa",
    category: "Residential",
    location: "ECR, Chennai",
    year: 2023,
    area: "4,200 sq.ft",
    client: "Private Residence",
    description:
      "A contemporary coastal villa with open-plan living, double-height ceilings, and panoramic sea-facing balconies.",
    coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    ],
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1622015663084-307d19eabbbf?w=1200&q=80",
        after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      },
    ],
  },
  {
    slug: "nexus-corporate-park",
    title: "Nexus Corporate Park",
    category: "Commercial",
    location: "OMR, Chennai",
    year: 2022,
    area: "85,000 sq.ft",
    client: "Nexus Developers",
    description:
      "A LEED-aligned office campus featuring efficient floor plates, central atrium, and integrated smart building systems.",
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
      "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=1200&q=80",
    ],
  },
  {
    slug: "the-orchid-residences",
    title: "The Orchid Residences Interior",
    category: "Interior",
    location: "Anna Nagar, Chennai",
    year: 2023,
    area: "3,100 sq.ft",
    client: "Private Residence",
    description:
      "A warm, minimalist interior featuring custom joinery, natural stone, and a curated material palette.",
    coverImage: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1200&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    ],
  },
  {
    slug: "heritage-bungalow-restoration",
    title: "Heritage Bungalow Restoration",
    category: "Renovation",
    location: "Mylapore, Chennai",
    year: 2021,
    area: "5,600 sq.ft",
    client: "Private Family Trust",
    description:
      "Sensitive restoration of a century-old bungalow, preserving original Athangudi tiles and Burma teak structures while upgrading services.",
    coverImage: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
    ],
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=1200&q=80",
        after: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80",
      },
    ],
  },
  {
    slug: "metro-retail-plaza",
    title: "Metro Retail Plaza",
    category: "Commercial",
    location: "T. Nagar, Chennai",
    year: 2024,
    area: "32,000 sq.ft",
    client: "Metro Retail Group",
    description:
      "A vibrant multi-brand retail plaza with flexible tenant layouts and high-footfall circulation design.",
    coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&q=80",
    ],
  },
  {
    slug: "lakeview-family-home",
    title: "Lakeview Family Home",
    category: "Residential",
    location: "Sholinganallur, Chennai",
    year: 2024,
    area: "3,800 sq.ft",
    client: "Private Residence",
    description:
      "A three-level family home centered around a courtyard, designed for cross-ventilation and natural light.",
    coverImage: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = ["All", "Residential", "Commercial", "Interior", "Renovation"] as const;
