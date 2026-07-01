import { JobOpening } from "@/types";

export const jobOpenings: JobOpening[] = [
  {
    slug: "senior-site-engineer",
    title: "Senior Site Engineer",
    department: "Construction",
    location: "Tirunelveli, TN",
    type: "Full-time",
    experience: "5+ years",
    description:
      "Lead on-site execution for residential and commercial projects, coordinating with contractors, vendors, and the design team.",
    responsibilities: [
      "Supervise daily site activities and quality control",
      "Coordinate with architects and MEP consultants",
      "Manage site safety compliance",
      "Track project milestones and report progress",
    ],
    requirements: [
      "B.E./B.Tech in Civil Engineering",
      "5+ years in residential/commercial construction",
      "Strong knowledge of structural and MEP coordination",
      "Proficiency in AutoCAD and MS Project",
    ],
  },
  {
    slug: "interior-designer",
    title: "Interior Designer",
    department: "Design",
    location: "Tirunelveli, TN",
    type: "Full-time",
    experience: "2-5 years",
    description:
      "Develop interior design concepts, mood boards, and 3D visualizations for residential and commercial clients.",
    responsibilities: [
      "Create concept designs and 3D renders",
      "Select materials, finishes, and furnishings",
      "Coordinate with execution and procurement teams",
      "Present design concepts to clients",
    ],
    requirements: [
      "Bachelor's degree in Interior Design",
      "Proficiency in SketchUp, AutoCAD, and 3ds Max",
      "Strong portfolio of residential/commercial work",
      "Excellent client communication skills",
    ],
  },
  {
    slug: "project-coordinator",
    title: "Project Coordinator",
    department: "Operations",
    location: "Tirunelveli, TN",
    type: "Full-time",
    experience: "1-3 years",
    description:
      "Support project managers in scheduling, vendor coordination, and documentation across active construction sites.",
    responsibilities: [
      "Maintain project schedules and documentation",
      "Coordinate vendor and supplier deliveries",
      "Track budgets against actuals",
      "Prepare progress reports for stakeholders",
    ],
    requirements: [
      "Degree in Civil Engineering, Architecture, or related field",
      "Strong organizational and communication skills",
      "Familiarity with MS Excel and project tracking tools",
    ],
  },
];

export function getJobBySlug(slug: string) {
  return jobOpenings.find((j) => j.slug === slug);
}
