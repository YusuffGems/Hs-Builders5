"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types";

export function ProjectCard({ project, index=0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
      transition={{duration:.5, delay:index*.06}}>
      <Link href={`/projects/${project.slug}`} className="group block" data-cursor>
        <div className="relative mb-4 aspect-[4/3] overflow-hidden">
          <Image src={project.coverImage} alt={project.title} fill
            className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <ArrowUpRight className="absolute right-4 top-4 h-6 w-6 -translate-y-2 text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white"
            style={{background:"var(--gold)"}}>
            {project.category}
          </span>
        </div>
        <h3 className="display text-xl font-bold" style={{color:"var(--ink)"}}>{project.title}</h3>
        <p className="mt-1 text-sm" style={{color:"var(--ink-3)"}}>{project.location} · {project.year}</p>
      </Link>
    </motion.div>
  );
}
