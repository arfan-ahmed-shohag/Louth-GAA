type IconProps = { className?: string };

function Line({ d, className = "size-5" }: IconProps & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Line d="M5 12h14M13 6l6 6-6 6" {...p} />
);
export const ChevronLeft = (p: IconProps) => <Line d="M15 5l-7 7 7 7" {...p} />;
export const ChevronRight = (p: IconProps) => <Line d="M9 5l7 7-7 7" {...p} />;
export const ChevronDown = (p: IconProps) => <Line d="M5 9l7 7 7-7" {...p} />;
export const MenuIcon = (p: IconProps) => (
  <Line d="M3 6h18M3 12h18M3 18h18" {...p} />
);
export const CloseIcon = (p: IconProps) => <Line d="M5 5l14 14M19 5L5 19" {...p} />;
export const SearchIcon = (p: IconProps) => (
  <Line d="M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM15.5 15.5L21 21" {...p} />
);
export const ExternalIcon = (p: IconProps) => (
  <Line d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" {...p} />
);

/** Louth GAA's own accounts. Add an entry here to show it on the homepage. */
export const socials: { name: string; href: string; path: string }[] = [
  {
    name: "X",
    href: "https://x.com/louthgaa",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/lOUTHGAAOFFICIAL/",
    path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/officiallouthgaa/",
    path: "M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6zm0 2.2A3.8 3.8 0 0 0 3.200 7v10A3.800 3.800 0 0 0 7 20.800h10a3.800 3.800 0 0 0 3.800-3.800V7A3.800 3.800 0 0 0 17 3.200zM12 6.350a5.650 5.650 0 1 1 0 11.300 5.650 5.650 0 0 1 0-11.300zm0 2.200a3.450 3.450 0 1 0 0 6.900 3.450 3.450 0 0 0 0-6.900zM18 4.700a1.300 1.300 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600z",
  },
];
