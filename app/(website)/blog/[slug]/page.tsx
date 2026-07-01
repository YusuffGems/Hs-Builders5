import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { Container } from "@/components/common/container";
import { BlogCard } from "@/components/blog/blog-card";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { breadcrumbSchema } from "@/lib/schema";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return buildMetadata({ title: "Post Not Found", description: "", path: "/blog" });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: siteConfig.url },
              { name: "Blog", url: `${siteConfig.url}/blog` },
              { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
            ])
          ),
        }}
      />

      <article>
        <section className="relative h-[50vh] min-h-[360px] w-full">
          <Image src={post.coverImage} alt={post.title} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/50 to-transparent" />
          <Container className="absolute inset-x-0 bottom-0 pb-10">
            <span className="mb-3 inline-block rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">
              {post.category}
            </span>
            <h1 className="max-w-3xl font-heading text-3xl font-extrabold text-white sm:text-4xl">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-secondary-200">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
              <span>By {post.author}</span>
            </div>
          </Container>
        </section>

        <section className="section-padding bg-white dark:bg-secondary-950">
          <Container className="max-w-3xl">
            <div className="prose prose-secondary max-w-none dark:prose-invert">
              {post.content.split("\n\n").map((para, i) => (
                <p key={i} className="mb-5 leading-relaxed text-secondary-700 dark:text-secondary-300">
                  {para}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary-100 px-3 py-1 text-xs font-medium text-secondary-600 dark:bg-secondary-800 dark:text-secondary-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Container>
        </section>
      </article>

      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/40">
        <Container>
          <h2 className="mb-10 text-center font-heading text-2xl font-bold text-secondary-900 dark:text-white">
            More Articles
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
