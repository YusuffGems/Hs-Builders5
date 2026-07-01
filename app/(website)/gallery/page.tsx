"use client";

import { PageHero } from "@/components/common/page-hero";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaSection } from "@/components/common/cta-section";
import { galleryImages } from "@/data/gallery";

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrowKey="gallery_hero_eyebrow" titleKey="gallery_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
