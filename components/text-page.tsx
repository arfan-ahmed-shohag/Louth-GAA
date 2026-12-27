import type { ReactNode } from "react";

/** Plain page for legal text. */
export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap grid items-start gap-8 py-14 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:py-20">
      <h1 className="heading text-4xl lg:text-6xl">{title}</h1>
      <div className="space-y-5 text-lg leading-relaxed [&_a]:underline [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-bold">
        {children}
      </div>
    </div>
  );
}
