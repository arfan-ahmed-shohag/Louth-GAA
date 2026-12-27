"use client";

import { getImageProps } from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { WarmImage } from "@/lib/warm-list";

type Connection = { saveData?: boolean; effectiveType?: string };

/** Downloads the same file the page will ask for, so it comes from the browser's cache. */
function load({ src, sizes }: WarmImage, priority: "low" | "high") {
  const { props } = getImageProps(
    sizes ? { src, alt: "", fill: true, sizes } : { src, alt: "", width: 140, height: 140 },
  );
  return new Promise<void>((done) => {
    const img = new window.Image();
    img.onload = img.onerror = () => done();
    img.fetchPriority = priority;
    if (props.sizes) img.sizes = props.sizes;
    if (props.srcSet) img.srcset = props.srcSet;
    img.src = props.src;
  });
}

/**
 * Makes later pages open at once. When the first page has finished loading, it
 * quietly fetches the other pages and their photos, one page at a time.
 * Off for visitors who save data or have a slow connection.
 */
export function WarmPages() {
  const router = useRouter();

  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: Connection };
    if (process.env.NODE_ENV === "development") return;
    if (connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "")) return;

    let stopped = false;
    const seen = new Set<string>();
    const list = () => import("@/lib/warm-list");

    const warm = async (href: string, images: WarmImage[], priority: "low" | "high") => {
      if (seen.has(href)) return;
      seen.add(href);
      router.prefetch(href, { kind: "full" });
      await Promise.all(images.map((image) => load(image, priority)));
    };

    const start = async () => {
      const { mainPages } = await list();
      // The squad pages' surname font is not preloaded, see app/layout.tsx.
      const surname = getComputedStyle(document.documentElement).getPropertyValue("--font-surname");
      document.fonts.load(`700 1em ${surname}`);
      for (const [href, images] of Object.entries(mainPages)) {
        if (stopped) return;
        await warm(href, images, "low");
      }
    };

    const onPoint = async (e: PointerEvent) => {
      const link = e.target instanceof Element && e.target.closest("a");
      if (!link || link.origin !== location.origin || seen.has(link.pathname)) return;
      const { mainPages, articlePages } = await list();
      const images = articlePages[link.pathname] ?? mainPages[link.pathname];
      if (images) warm(link.pathname, images, "high");
    };

    // Give the page a moment after loading, so its own photos come first.
    let timer = 0;
    const onLoad = () => {
      timer = window.setTimeout(start, 300);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    document.addEventListener("pointerover", onPoint, { passive: true });

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      document.removeEventListener("pointerover", onPoint);
    };
  }, [router]);

  return null;
}
