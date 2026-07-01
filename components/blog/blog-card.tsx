"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { BlogPost } from "@/types";
import { useLanguage } from "@/lib/i18n/language-provider";

export function BlogCard({ post }: { post: BlogPost }) {
  const { t } = useLanguage();
  return (
    <Link href={`/blog/${post.slug}`} className="group block" data-cursor>
      <div className="relative mb-4 aspect-[16/10] overflow-hidden">
        <Image src={post.coverImage} alt={post.title} fill
          className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" />
        <span className="absolute left-4 top-4 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white"
          style={{background:"var(--gold)"}}>
          {post.category}
        </span>
      </div>
      <div className="flex items-center gap-4 text-xs mb-3" style={{color:"var(--ink-3)"}}>
        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />
          {new Date(post.publishedAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
        </span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5"/>{post.readTime}</span>
      </div>
      <h3 className="display text-xl font-bold leading-[1.2] transition-colors group-hover:text-gold-DEFAULT"
        style={{color:"var(--ink)"}}>{post.title}</h3>
      <p className="mt-2 text-sm line-clamp-2" style={{color:"var(--ink-3)"}}>{post.excerpt}</p>
      <span className="mt-4 flex items-center gap-2 border-b pb-0.5 text-xs font-semibold w-fit"
        style={{borderColor:"var(--gold)", color:"var(--gold)"}}>
        {t("blog_read")}
      </span>
    </Link>
  );
}
