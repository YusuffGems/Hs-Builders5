import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Calendar, Ruler, User } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import { Container } from "@/components/common/container";
import { CtaSection } from "@/components/common/cta-section";
import { ProjectCard } from "@/components/projects/project-card";
import { BeforeAfterSlider } from "@/components/projects/before-after-slider";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { breadcrumbSchema } from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: "Project Not Found", description: "", path: "/projects" });
  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.coverImage,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const details = [
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Calendar, label: "Year", value: String(project.year) },
    { icon: Ruler, label: "Area", value: project.area },
    { icon: User, label: "Client", value: project.client },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: siteConfig.url },
              { name: "Projects", url: `${siteConfig.url}/projects` },
              { name: project.title, url: `${siteConfig.url}/projects/${project.slug}` },
            ])
          ),
        }}
      />

      <section className="relative h-[60vh] min-h-[420px] w-full">
        <Image src={project.coverImage} alt={project.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/40 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-10">
          <span className="mb-3 inline-block rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">
            {project.category}
          </span>
          <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            {project.title}
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-secondary-900 dark:text-white">
              Project Overview
            </h2>
            <p className="mt-4 leading-relaxed text-secondary-600 dark:text-secondary-300">
              {project.description}
            </p>

            {project.beforeAfter && project.beforeAfter.length > 0 && (
              <div className="mt-10">
                <h2 className="mb-4 font-heading text-2xl font-bold text-secondary-900 dark:text-white">
                  Before & After
                </h2>
                <BeforeAfterSlider
                  before={project.beforeAfter[0].before}
                  after={project.beforeAfter[0].after}
                />
              </div>
            )}

            <div className="mt-10 grid grid-cols-2 gap-4">
              {project.gallery.map((img, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={img}
                    alt={`${project.title} gallery image ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-2xl border border-secondary-200 bg-secondary-50 p-6 dark:border-secondary-800 dark:bg-secondary-900">
              <h3 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
                Project Details
              </h3>
              <ul className="mt-4 space-y-4">
                {details.map((d) => (
                  <li key={d.label} className="flex items-center gap-3">
                    <d.icon className="h-4 w-4 shrink-0 text-primary-600" />
                    <div>
                      <p className="text-xs text-secondary-500 dark:text-secondary-400">{d.label}</p>
                      <p className="text-sm font-medium text-secondary-900 dark:text-white">{d.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/40">
        <Container>
          <h2 className="mb-10 text-center font-heading text-2xl font-bold text-secondary-900 dark:text-white">
            More Projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
