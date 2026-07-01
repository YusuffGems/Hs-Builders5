import { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "residential-construction",
    title: "Residential Construction",
    shortDescription:
      "End-to-end home construction with precision engineering and timeless design.",
    description:
      "We build homes that stand the test of time. From foundation to finish, our residential construction service covers structural engineering, material sourcing, on-site execution, and quality control — all delivered on schedule and within budget.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    features: [
      "Custom architectural planning",
      "Structural & civil engineering",
      "Premium material sourcing",
      "Dedicated project manager",
      "Transparent cost estimation",
      "On-time handover guarantee",
    ],
    process: [
      { step: 1, title: "Consultation", description: "Understanding your vision, budget, and site." },
      { step: 2, title: "Design & Approval", description: "Architectural drawings and regulatory approvals." },
      { step: 3, title: "Construction", description: "Foundation, structure, and finishing works." },
      { step: 4, title: "Handover", description: "Final inspection and key handover." },
    ],
  },
  {
    slug: "commercial-construction",
    title: "Commercial Construction",
    shortDescription:
      "Scalable commercial builds for offices, retail, and industrial spaces.",
    description:
      "Our commercial construction division delivers offices, retail outlets, warehouses, and industrial facilities engineered for functionality and built to regulatory codes, with minimal downtime for your business.",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    features: [
      "Office & retail fit-outs",
      "Warehouse & industrial builds",
      "Compliance & safety management",
      "Fast-track scheduling",
      "MEP coordination",
      "Post-construction support",
    ],
    process: [
      { step: 1, title: "Feasibility Study", description: "Site assessment and budget planning." },
      { step: 2, title: "Permits & Design", description: "Regulatory approvals and detailed plans." },
      { step: 3, title: "Build & Fit-out", description: "Civil works, MEP, and interior fit-out." },
      { step: 4, title: "Commissioning", description: "Testing, handover, and facility support." },
    ],
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    shortDescription:
      "Bespoke interiors that blend functionality with aesthetic excellence.",
    description:
      "Our interior design team crafts spaces that reflect your identity — from concept boards and 3D renders to furniture selection and final styling, every detail is curated.",
    icon: "Sofa",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    features: [
      "3D visualization & mood boards",
      "Space planning",
      "Custom furniture & decor",
      "Lighting design",
      "Material & finish selection",
      "Turnkey styling",
    ],
    process: [
      { step: 1, title: "Discovery", description: "Lifestyle, brand, and space requirements." },
      { step: 2, title: "Concept Design", description: "Mood boards and 3D visualizations." },
      { step: 3, title: "Execution", description: "Procurement, fabrication, and installation." },
      { step: 4, title: "Styling", description: "Final styling and walkthrough." },
    ],
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    shortDescription: "Transforming existing spaces without compromising daily life.",
    description:
      "Whether it's a single room or a full property overhaul, our renovation team works with minimal disruption, structural sensitivity, and a sharp eye for upgrading aging spaces.",
    icon: "Hammer",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80",
    features: [
      "Structural assessment",
      "Kitchen & bath remodeling",
      "Whole-home renovation",
      "Heritage restoration",
      "Energy-efficiency upgrades",
      "Phased execution planning",
    ],
    process: [
      { step: 1, title: "Assessment", description: "Structural survey and scope definition." },
      { step: 2, title: "Planning", description: "Design revisions and approvals." },
      { step: 3, title: "Renovation", description: "Demolition, rebuild, and finishing." },
      { step: 4, title: "Final Walkthrough", description: "Quality check and handover." },
    ],
  },
  {
    slug: "architecture-planning",
    title: "Architecture & Planning",
    shortDescription: "Thoughtful architectural design grounded in site and structure.",
    description:
      "Our in-house architects translate ambition into buildable plans — balancing aesthetics, regulatory compliance, structural integrity, and long-term livability.",
    icon: "Compass",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
    features: [
      "Master planning",
      "Structural drawings",
      "Sustainable design",
      "Regulatory liaison",
      "BIM modeling",
      "Vastu-compliant layouts",
    ],
    process: [
      { step: 1, title: "Site Analysis", description: "Topography, orientation, and constraints." },
      { step: 2, title: "Schematic Design", description: "Layouts and massing studies." },
      { step: 3, title: "Detailed Drawings", description: "Structural and MEP drawing sets." },
      { step: 4, title: "Approval Support", description: "Liaison with local authorities." },
    ],
  },
  {
    slug: "turnkey-projects",
    title: "Turnkey Projects",
    shortDescription: "One contract, one team, zero coordination headaches for you.",
    description:
      "From the first sketch to the final key handover, our turnkey service manages design, construction, interiors, and compliance under a single accountable team.",
    icon: "KeyRound",
    image: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=1200&q=80",
    features: [
      "Single point of accountability",
      "Fixed-price contracts",
      "Integrated design-build",
      "Milestone-based delivery",
      "Quality assurance audits",
      "Move-in ready handover",
    ],
    process: [
      { step: 1, title: "Brief & Budget", description: "Defining scope and fixed pricing." },
      { step: 2, title: "Design-Build", description: "Parallel design and construction tracks." },
      { step: 3, title: "Interiors", description: "Integrated interior fit-out." },
      { step: 4, title: "Key Handover", description: "Move-in ready delivery." },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
