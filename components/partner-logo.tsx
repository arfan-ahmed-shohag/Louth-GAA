import Image from "next/image";
import type { Partner } from "@/data/partners";

/** Sponsor logo on a white tile, linked to the sponsor. */
export function PartnerLogo({ partner: p, className }: { partner: Partner; className: string }) {
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`block bg-white transition-opacity hover:opacity-85 ${className}`}
    >
      <Image
        src={p.logo}
        alt={`${p.name} (opens in a new tab)`}
        width={p.width}
        height={p.height}
        className="size-full object-contain"
      />
    </a>
  );
}
