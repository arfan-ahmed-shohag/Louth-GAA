"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

const arrow =
  "grid size-11 place-items-center bg-brand-bright text-white transition-colors not-disabled:hover:bg-white not-disabled:hover:text-brand disabled:opacity-40";

/** Swipeable row of cards with arrow buttons and a position bar. */
export function Slider({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: 0, size: 1 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setView({
        start: el.scrollLeft / el.scrollWidth,
        size: el.clientWidth / el.scrollWidth,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div role="group" aria-label={label} className="mt-10">
      <ul
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-1 lg:mx-0 lg:scroll-px-0 lg:gap-6 lg:px-0"
      >
        {Children.map(children, (child) => (
          <li className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[calc((100%-4.5rem)/4)]">
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center gap-6">
        <div className="relative h-1 flex-1 bg-white/25" aria-hidden="true">
          <span
            className="absolute inset-y-0 bg-white"
            style={{ left: `${view.start * 100}%`, width: `${view.size * 100}%` }}
          />
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label={`${label}: previous`}
            disabled={view.start <= 0.005}
            onClick={() => move(-1)}
            className={arrow}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label={`${label}: next`}
            disabled={view.start + view.size >= 0.995}
            onClick={() => move(1)}
            className={arrow}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
