"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Service } from "@/types";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] || Icons.Hammer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-secondary-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-secondary-800 dark:bg-secondary-900"
      )}
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 text-primary-700 transition-colors group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-900/40 dark:text-primary-300">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="font-heading text-xl font-bold text-secondary-900 dark:text-white">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-secondary-600 dark:text-secondary-300">
        {service.shortDescription}
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-all group-hover:gap-2 dark:text-primary-400"
      >
        Learn More <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </motion.div>
  );
}
