import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-7 inline-flex min-h-12 items-center gap-3 bg-brand px-6 font-bold text-white transition-colors hover:bg-brand-dark"
    >
      {children}
      <ArrowRight />
    </Link>
  );
}
