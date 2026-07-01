import { GalleryImage, FAQItem } from "@/types";

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80", alt: "Modern villa exterior", category: "Residential", width: 900, height: 1200 },
  { id: "g2", src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80", alt: "Corporate office building", category: "Commercial", width: 900, height: 600 },
  { id: "g3", src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900&q=80", alt: "Minimalist living room interior", category: "Interior", width: 900, height: 1200 },
  { id: "g4", src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900&q=80", alt: "Restored heritage bungalow", category: "Renovation", width: 900, height: 600 },
  { id: "g5", src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=900&q=80", alt: "Custom kitchen design", category: "Interior", width: 900, height: 1200 },
  { id: "g6", src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80", alt: "Retail plaza storefront", category: "Commercial", width: 900, height: 600 },
  { id: "g7", src: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=900&q=80", alt: "Family home courtyard", category: "Residential", width: 900, height: 1200 },
  { id: "g8", src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=80", alt: "Restored interior detail", category: "Renovation", width: 900, height: 600 },
  { id: "g9", src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80", alt: "Villa balcony view", category: "Residential", width: 900, height: 1200 },
];

export const galleryCategories = ["All", "Residential", "Commercial", "Interior", "Renovation"] as const;

export const faqs: FAQItem[] = [
  {
    question: "How long does a typical residential construction project take?",
    answer:
      "Most residential projects take between 8 to 14 months depending on size and complexity, from foundation to final handover.",
  },
  {
    question: "Do you provide fixed-price contracts?",
    answer:
      "Yes, we offer fixed-price contracts for turnkey projects, giving you cost certainty from the start with no hidden charges.",
  },
  {
    question: "Can you handle both design and construction together?",
    answer:
      "Absolutely. Our turnkey service integrates architecture, structural engineering, construction, and interior design under one accountable team.",
  },
  {
    question: "Do you offer post-construction support or warranty?",
    answer:
      "Yes, all our projects come with structural and finishing warranties, along with dedicated post-handover support.",
  },
  {
    question: "Which cities do you currently operate in?",
    answer:
      "We are based in Tirunelveli and currently undertake projects across Tamil Nadu, with select projects in neighboring states.",
  },
];
