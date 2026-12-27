"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "./icons";

/** Floating button on phones, shown once the visitor has scrolled down. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!shown) return null;
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
      className="on-dark fixed bottom-4 left-1/2 z-30 flex h-11 -translate-x-1/2 items-center gap-3 rounded-full bg-night/65 px-4 text-xs font-bold tracking-wide whitespace-nowrap text-white uppercase lg:hidden"
    >
      Back to the top
      <ArrowRight className="size-4 -rotate-90" />
    </button>
  );
}
