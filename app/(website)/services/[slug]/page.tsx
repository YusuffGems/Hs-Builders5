import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { CheckCircle2 } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { Container } from "@/components/common/container";
import { CtaSection } from "@/components/common/cta-section";
import { ServiceCard } from "@/components/services/service-card";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { breadcrumbSchema } from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return buildMetadata({ title: "Service Not Found", description: "", path: "/services" });
  return buildMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] || Icons.Hammer;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: siteConfig.url },
              { name: "Services", url: `${siteConfig.url}/services` },
              { name: service.title, url: `${siteConfig.url}/services/${service.slug}` },
            ])
          ),
        }}
      />

      <section className="relative bg-secondary-950 py-24">
        <div className="absolute inset-0">
          <Image src={service.image} alt={service.title} fill className="object-cover opacity-30" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/80 to-secondary-950/40" />
        </div>
        <Container className="relative">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-white">
            <Icon className="h-8 w-8" />
          </div>
          <h1 className="max-w-2xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-xl text-secondary-200">{service.shortDescription}</p>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-secondary-900 dark:text-white">
              Overview
            </h2>
            <p className="mt-4 leading-relaxed text-secondary-600 dark:text-secondary-300">
              {service.description}
            </p>

            <h2 className="mt-12 font-heading text-2xl font-bold text-secondary-900 dark:text-white">
              Our Process
            </h2>
            <div className="mt-6 space-y-6">
              {service.process.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 font-heading font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-2xl border border-secondary-200 bg-secondary-50 p-6 dark:border-secondary-800 dark:bg-secondary-900">
              <h3 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
                What&apos;s Included
              </h3>
              <ul className="mt-4 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-secondary-700 dark:text-secondary-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 block rounded-full bg-primary-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-primary-700"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/40">
        <Container>
          <h2 className="mb-10 text-center font-heading text-2xl font-bold text-secondary-900 dark:text-white">
            Other Services
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
