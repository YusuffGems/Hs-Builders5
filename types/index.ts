export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  process: { step: number; title: string; description: string }[];
}

export interface Project {
  slug: string;
  title: string;
  category: "Residential" | "Commercial" | "Interior" | "Renovation";
  location: string;
  year: number;
  area: string;
  client: string;
  description: string;
  coverImage: string;
  gallery: string[];
  beforeAfter?: { before: string; after: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar: string;
  projectSlug?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  authorAvatar: string;
  publishedAt: string;
  readTime: string;
  category: string;
  tags: string[];
}

export interface JobOpening {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  service?: string;
}
