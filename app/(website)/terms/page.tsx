import { Container } from "@/components/common/container";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms & Conditions for using ${siteConfig.name}'s website and services.`,
  path: "/terms",
});

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing and using this website, you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our website.",
  },
  {
    title: "2. Services",
    content:
      "HS Builders & Interior provides construction, renovation, and interior design services as described on this website. All project engagements are subject to a separate written contract outlining scope, pricing, and timelines.",
  },
  {
    title: "3. Quotes & Estimates",
    content:
      "Quotes provided through this website or via inquiry forms are estimates only and may be subject to change following a formal site visit, structural assessment, and finalized scope of work.",
  },
  {
    title: "4. Intellectual Property",
    content:
      "All content on this website, including text, images, logos, and designs, is the property of HS Builders & Interior and may not be reproduced without prior written consent.",
  },
  {
    title: "5. Limitation of Liability",
    content:
      "HS Builders & Interior shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or reliance on information presented herein.",
  },
  {
    title: "6. Project-Specific Terms",
    content:
      "Specific terms relating to payment schedules, warranties, change orders, and timelines for individual projects are governed by the signed construction or interior design agreement, which supersedes any general statements made on this website.",
  },
  {
    title: "7. Governing Law",
    content:
      "These Terms & Conditions are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in Chennai, Tamil Nadu.",
  },
  {
    title: "8. Contact Us",
    content: `For questions regarding these Terms & Conditions, please contact us at ${siteConfig.email} or ${siteConfig.phone}.`,
  },
];

export default function TermsPage() {
  return (
    <section className="section-padding bg-white dark:bg-secondary-950">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-secondary-900 dark:text-white sm:text-4xl">
          Terms & Conditions
        </h1>
        <p className="mt-3 text-sm text-secondary-500 dark:text-secondary-400">
          Last updated: January 2026
        </p>

        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
                {s.title}
              </h2>
              <p className="mt-2 leading-relaxed text-secondary-600 dark:text-secondary-300">
                {s.content}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
