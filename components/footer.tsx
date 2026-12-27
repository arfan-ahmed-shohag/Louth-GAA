import Image from "next/image";
import Link from "next/link";
import { footerColumns, legalLinks, type NavItem } from "@/data/site";

function FooterLink({ link }: { link: NavItem }) {
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
      {link.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={link.href} className="hover:underline">
      {link.label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[auto_1fr] lg:gap-16 lg:py-18">
        <Link href="/" className="justify-self-start lg:border-r lg:border-line lg:pr-16">
          <Image
            src="/crests/louth.png"
            alt="Louth GAA home"
            width={287}
            height={315}
            className="h-24 w-auto lg:h-32"
          />
        </Link>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="font-bold text-brand">{col.title}</h2>
              <ul className="mt-4 space-y-3 text-[0.9375rem]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="on-dark bg-brand text-sm text-white">
        <div className="wrap flex flex-col gap-4 pt-5 pb-20 md:flex-row md:justify-between lg:pb-5">
          <p>© 2026 Louth GAA. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <FooterLink link={link} />
              </li>
            ))}
            <li>Website by Tonn Digital</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
