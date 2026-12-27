"use client";

import Image from "next/image";
import { useState } from "react";
import type { Slide } from "@/data/history";
import { ChevronLeft, ChevronRight } from "./icons";

const arrow =
  "grid size-11 place-items-center bg-brand text-white transition-colors hover:bg-brand-dark";

/** One photo at a time with caption, counter, arrows and a progress bar. */
export function EraSlider({ label, slides }: { label: string; slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const move = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <div role="group" aria-label={`${label} photos`} className="mt-8">
      <div className="relative aspect-[16/10] bg-night lg:aspect-[21/9]">
        <Image
          key={slide.image}
          src={slide.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-contain"
        />
      </div>
      {slides.length > 1 && (
        <progress
          aria-hidden="true"
          value={index + 1}
          max={slides.length}
          className="block h-1 w-full appearance-none bg-line [&::-moz-progress-bar]:bg-brand [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-brand"
        />
      )}
      <div className="mt-4 flex items-center justify-between gap-4">
        <p aria-live="polite" className="font-medium">
          {slide.caption}
        </p>
        {slides.length > 1 && (
          <div className="flex shrink-0 items-center gap-1">
            <span className="mr-3 whitespace-nowrap text-muted tabular-nums">
              {index + 1} / {slides.length}
            </span>
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={arrow}>
              <ChevronLeft />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className={arrow}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
