import Image from "next/image";
import type { ReactNode } from "react";
import { blur } from "@/lib/blur";
import { sizes } from "@/lib/image-sizes";

export function PageHero({
  title,
  image,
  focus = 30,
  crest,
  children,
}: {
  title: string;
  image: string;
  /** Which part of the photo stays in view: 0 is the top, 100 the bottom. */
  focus?: number;
  crest?: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate flex min-h-80 flex-col justify-end overflow-hidden bg-night text-white lg:min-h-[28rem]">
      <Image
        src={image}
        alt=""
        fill
        sizes={sizes.full}
        {...blur(image)}
        decoding="sync"
        loading="eager"
        fetchPriority="high"
        style={{ objectPosition: `50% ${focus}%` }}
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-night/90 via-night/45 to-night/15" />
      <div className="wrap py-10 lg:py-14">
        {crest && (
          <Image src={crest} alt="" width={287} height={315} className="mb-5 h-20 w-auto lg:h-28" />
        )}
        <h1 className="heading text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
