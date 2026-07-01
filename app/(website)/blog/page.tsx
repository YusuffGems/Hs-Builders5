"use client";

import { PageHero } from "@/components/common/page-hero";
import { BlogCard } from "@/components/blog/blog-card";
import { CtaSection } from "@/components/common/cta-section";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrowKey="blog_hero_eyebrow" titleKey="blog_hero_title" />
      <section className="section-y" style={{background:"var(--paper)"}}>
        <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map(post => <BlogCard key={post.slug} post={post} />)}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
