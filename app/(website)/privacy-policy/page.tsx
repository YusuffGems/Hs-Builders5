import { Container } from "@/components/common/container";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} — how we collect, use, and protect your information.`,
  path: "/privacy-policy",
});

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "We collect information you provide directly to us, such as your name, email address, phone number, and project details when you fill out our contact form or request a quote. We may also collect technical information such as IP address, browser type, and pages visited through cookies and analytics tools.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "We use the information collected to respond to your inquiries, provide quotes, deliver our services, improve our website, and send relevant updates about our projects and services. We do not sell your personal information to third parties.",
  },
  {
    title: "3. Cookies",
    content:
      "Our website uses cookies to enhance user experience, analyze site traffic, and remember your preferences such as dark/light mode. You can disable cookies through your browser settings, though some features may not function properly as a result.",
  },
  {
    title: "4. Data Sharing",
    content:
      "We may share your information with trusted third-party vendors who assist us in operating our website, conducting business, or servicing you, provided those parties agree to keep this information confidential.",
  },
  {
    title: "5. Data Security",
    content:
      "We implement reasonable administrative, technical, and physical safeguards to protect your personal information from unauthorized access, disclosure, or misuse.",
  },
  {
    title: "6. Your Rights",
    content:
      "You have the right to request access to, correction of, or deletion of your personal data held by us. To exercise these rights, please contact us using the details on our Contact page.",
  },
  {
    title: "7. Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.",
  },
  {
    title: "8. Contact Us",
    content: `If you have any questions about this Privacy Policy, please contact us at ${siteConfig.email} or ${siteConfig.phone}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="section-padding bg-white dark:bg-secondary-950">
      <Container className="max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-secondary-900 dark:text-white sm:text-4xl">
          Privacy Policy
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
