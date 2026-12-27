import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsBrowser, NewsView } from "@/components/news-browser";

export const metadata: Metadata = { title: "Latest News" };

export default function NewsPage() {
  return (
    <Suspense fallback={<NewsView category="All News" />}>
      <NewsBrowser />
    </Suspense>
  );
}
