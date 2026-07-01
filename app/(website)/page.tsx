import { Hero } from "@/components/home/hero";
import { MarqueeStrip } from "@/components/common/marquee-strip";
import { AboutStrip } from "@/components/home/about-strip";
import { ServicesPreview } from "@/components/home/services-preview";
import { StatsCounter } from "@/components/home/stats-counter";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaSection } from "@/components/common/cta-section";
import { faqs } from "@/data/gallery";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Premium Construction & Interior Design in Tirunelveli",
  description: "HS Builders & Interior delivers premium residential, commercial, and interior design services across Tamil Nadu. 480+ projects, 16+ years.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }} />
      <Hero />
      <MarqueeStrip />
      <AboutStrip />
      <StatsCounter />
      <ServicesPreview />
      <ProjectsPreview />
      <TestimonialsCarousel />
      <FaqAccordion items={faqs} />
      <CtaSection />
    </>
  );
}
