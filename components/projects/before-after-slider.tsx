"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full select-none overflow-hidden rounded-2xl"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      <Image src={after} alt="After" fill className="object-cover" sizes="100vw" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image src={before} alt="Before" fill className="object-cover" sizes="100vw" />
      </div>
      <div
        className="absolute inset-y-0 flex w-1 -translate-x-1/2 cursor-ew-resize items-center justify-center bg-white"
        style={{ left: `${position}%` }}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-lg">
          <MoveHorizontal className="h-4 w-4 text-secondary-900" />
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-secondary-950/70 px-3 py-1 text-xs font-semibold text-white">
        Before
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-primary-600/90 px-3 py-1 text-xs font-semibold text-white">
        After
      </span>
    </div>
  );
}
