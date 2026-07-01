"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryImage } from "@/types";
import { galleryCategories } from "@/data/gallery";
import { useLanguage } from "@/lib/i18n/language-provider";

const filterKeyMap: Record<string, string> = {
  All:"projects_filter_all", Residential:"projects_filter_residential",
  Commercial:"projects_filter_commercial", Interior:"projects_filter_interior", Renovation:"projects_filter_renovation",
};

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const { t } = useLanguage();
  const [active, setActive] = useState<string>("All");
  const [lbIdx, setLbIdx] = useState<number|null>(null);
  const filtered = active === "All" ? images : images.filter(i => i.category === active);
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {[...galleryCategories].map(c => (
          <button key={c} onClick={() => setActive(c)}
            className="border px-5 py-2 text-sm font-medium transition-all"
            style={{borderColor:active===c?"var(--gold)":"var(--border)", background:active===c?"var(--gold)":"transparent", color:active===c?"white":"var(--ink-2)"}}>
            {t(filterKeyMap[c] ?? c)}
          </button>
        ))}
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((img, i) => (
          <button key={img.id} onClick={() => setLbIdx(i)} className="group block w-full overflow-hidden" style={{breakInside:"avoid"}}>
            <Image src={img.src} alt={img.alt} width={img.width} height={img.height}
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {lbIdx !== null && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{background:"rgba(0,0,0,0.95)"}} onClick={() => setLbIdx(null)}>
            <button onClick={() => setLbIdx(null)} className="absolute right-6 top-6 text-white opacity-60 hover:opacity-100"><X className="h-6 w-6" /></button>
            <button onClick={e=>{e.stopPropagation();setLbIdx(j=>j===null?null:(j-1+filtered.length)%filtered.length)}}
              className="absolute left-4 text-white opacity-60 hover:opacity-100"><ChevronLeft className="h-8 w-8" /></button>
            <div className="relative max-h-[80vh] max-w-4xl w-full" onClick={e=>e.stopPropagation()}>
              <Image src={filtered[lbIdx].src} alt={filtered[lbIdx].alt} width={filtered[lbIdx].width} height={filtered[lbIdx].height}
                className="mx-auto max-h-[80vh] w-auto object-contain" />
            </div>
            <button onClick={e=>{e.stopPropagation();setLbIdx(j=>j===null?null:(j+1)%filtered.length)}}
              className="absolute right-4 text-white opacity-60 hover:opacity-100"><ChevronRight className="h-8 w-8" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
