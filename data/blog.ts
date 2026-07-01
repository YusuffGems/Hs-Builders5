import { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "5-trends-shaping-residential-architecture-2026",
    title: "5 Trends Shaping Residential Architecture in 2026",
    excerpt:
      "From biophilic design to modular construction, here's what's redefining how homes are built this year.",
    content: `Residential architecture continues to evolve as homeowners demand spaces that are sustainable, flexible, and deeply personal. This year, five trends stand out.

First, biophilic design has moved from buzzword to baseline expectation, with courtyards, light wells, and indoor greenery becoming standard rather than premium add-ons.

Second, modular and prefabricated construction methods are accelerating timelines without sacrificing quality, particularly for mid-sized residential projects.

Third, multi-generational living layouts are back in demand, with flexible floor plans that can adapt as family needs change over time.

Fourth, energy-conscious design — passive cooling, solar integration, and rainwater harvesting — is now a baseline client requirement rather than an optional upgrade.

Finally, material honesty is trending: exposed concrete, natural stone, and locally sourced timber are replacing heavily processed finishes, giving homes a grounded, authentic character.`,
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    author: "Hari Sundaram",
    authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    publishedAt: "2026-04-12",
    readTime: "6 min read",
    category: "Architecture",
    tags: ["Trends", "Residential", "Design"],
  },
  {
    slug: "how-to-budget-your-home-renovation",
    title: "How to Budget Your Home Renovation the Right Way",
    excerpt:
      "A realistic, phased approach to renovation budgeting that prevents mid-project surprises.",
    content: `Renovation projects often go over budget not because of poor planning, but because of unplanned discoveries once walls come down. Here's how to budget realistically.

Start with a detailed scope document — vague briefs lead to vague quotes. Get itemized estimates from your contractor that separate structural work, finishes, and fixtures.

Always reserve a contingency of 15-20% for unforeseen structural or plumbing issues, especially in older properties.

Sequence your spending: prioritize structural and waterproofing work before cosmetic upgrades, since these are harder and costlier to fix later.

Finally, get fixed-price quotes wherever possible rather than time-and-material billing, so your budget stays predictable from day one.`,
    coverImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80",
    author: "Meena Krishnan",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    publishedAt: "2026-03-02",
    readTime: "5 min read",
    category: "Renovation",
    tags: ["Budgeting", "Renovation", "Tips"],
  },
  {
    slug: "choosing-the-right-contractor-checklist",
    title: "Choosing the Right Construction Contractor: A Complete Checklist",
    excerpt:
      "The questions every homeowner should ask before signing a construction contract.",
    content: `Selecting a contractor is one of the most consequential decisions in any build. Use this checklist before signing anything.

Verify licensing, insurance, and past project references — and actually visit a completed site if possible, not just photos.

Ask for a detailed payment schedule tied to milestones, not arbitrary dates, so payments track actual progress.

Clarify how change orders are handled, since scope changes are common and should have a clear, written process.

Review warranty terms in writing — structural warranties typically run longer than finishing warranties, and you should know the difference.

Finally, trust your communication experience during the quotation phase; it's usually a preview of how the entire project will be managed.`,
    coverImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
    author: "Hari Sundaram",
    authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    publishedAt: "2026-01-18",
    readTime: "7 min read",
    category: "Guides",
    tags: ["Contractor", "Checklist", "Construction"],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((b) => b.slug === slug);
}
