import { notFound } from "next/navigation";
import Link from "next/link";
import { Briefcase, MapPin, Clock, BarChart3 } from "lucide-react";
import { jobOpenings, getJobBySlug } from "@/data/careers";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return jobOpenings.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return buildMetadata({ title: "Job Not Found", description: "", path: "/careers" });
  return buildMetadata({
    title: job.title,
    description: job.description,
    path: `/careers/${job.slug}`,
  });
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const details = [
    { icon: Briefcase, label: job.department },
    { icon: MapPin, label: job.location },
    { icon: Clock, label: job.type },
    { icon: BarChart3, label: job.experience },
  ];

  return (
    <section className="section-padding bg-white dark:bg-secondary-950">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-secondary-900 dark:text-white sm:text-4xl">
          {job.title}
        </h1>
        <div className="mt-4 flex flex-wrap gap-4">
          {details.map((d) => (
            <span
              key={d.label}
              className="flex items-center gap-2 rounded-full bg-secondary-100 px-4 py-1.5 text-sm font-medium text-secondary-700 dark:bg-secondary-800 dark:text-secondary-200"
            >
              <d.icon className="h-4 w-4 text-primary-600" /> {d.label}
            </span>
          ))}
        </div>

        <p className="mt-8 leading-relaxed text-secondary-600 dark:text-secondary-300">
          {job.description}
        </p>

        <h2 className="mt-10 font-heading text-xl font-bold text-secondary-900 dark:text-white">
          Responsibilities
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-secondary-600 dark:text-secondary-300">
          {job.responsibilities.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <h2 className="mt-10 font-heading text-xl font-bold text-secondary-900 dark:text-white">
          Requirements
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-secondary-600 dark:text-secondary-300">
          {job.requirements.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl border border-secondary-200 bg-secondary-50 p-6 dark:border-secondary-800 dark:bg-secondary-900">
          <h3 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
            Ready to apply?
          </h3>
          <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-300">
            Send your resume and portfolio (if applicable) to our hiring team and we&apos;ll get back to you within 5 business days.
          </p>
          <Link href="/contact">
            <Button className="mt-4">Apply Now</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
