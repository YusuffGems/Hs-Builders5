export const siteConfig = {
  name: "HS Builders & Interior",
  shortName: "HS Builders",
  description:
    "HS Builders & Interior delivers premium construction and interior design services — from residential homes to commercial spaces — engineered for durability, designed for elegance.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hsbuildersinterior.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@hsbuildersinterior.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 81242 01301",
  address: "37 Alim Nagar, Ambai Main Road, Palayamkottai, Tirunelveli - 627002, Tamil Nadu, India",
  developer: {
    name: "YusuffGems",
    url: "https://www.yusuffux.com",
  },
  social: {
    facebook: "https://facebook.com/hsbuildersinterior",
    instagram: "https://instagram.com/hsbuildersinterior",
    linkedin: "https://linkedin.com/company/hsbuildersinterior",
    twitter: "https://twitter.com/hsbuildersint",
    youtube: "https://youtube.com/@hsbuildersinterior",
  },
  founded: 2009,
  projectsCompleted: 480,
  yearsExperience: 16,
  happyClients: 350,
  teamMembers: 60,
} as const;

export const navLinks: {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Residential Construction", href: "/services/residential-construction" },
      { label: "Commercial Construction", href: "/services/commercial-construction" },
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "Renovation & Remodeling", href: "/services/renovation-remodeling" },
      { label: "Architecture & Planning", href: "/services/architecture-planning" },
      { label: "Turnkey Projects", href: "/services/turnkey-projects" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Residential Construction", href: "/services/residential-construction" },
    { label: "Commercial Construction", href: "/services/commercial-construction" },
    { label: "Interior Design", href: "/services/interior-design" },
    { label: "Renovation & Remodeling", href: "/services/renovation-remodeling" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const;
