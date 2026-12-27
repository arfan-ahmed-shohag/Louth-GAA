import Image from "next/image";
import type { ReactNode } from "react";

export function PageHero({
  title,
  image,
  crest,
  children,
}: {
  title: string;
  image: string;
  crest?: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate flex min-h-80 flex-col justify-end overflow-hidden bg-night text-white lg:min-h-[28rem]">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="-z-20 object-cover object-[50%_30%]"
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
