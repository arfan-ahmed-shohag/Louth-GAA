export const SHOP_URL =
  "https://www.oneills.com/shop-by-team/gaa-county/louth-gaa.html";

export type NavItem = { label: string; href: string; external?: boolean };

export const nav: NavItem[] = [
  { label: "Latest", href: "/news" },
  { label: "Fixtures & Results", href: "/fixtures-results" },
  { label: "Teams", href: "/teams" },
  { label: "Clubs", href: "/clubs" },
  { label: "Partners", href: "/partners" },
  { label: "History", href: "/history" },
  { label: "Shop", href: SHOP_URL, external: true },
];

export const TICKETS_URL = "https://member.clubspot.app/club/louth-gaa/events";

/** Extra links at the bottom of the side menu. */
export const topLinks: NavItem[] = [
  { label: "LúTV", href: "https://clubber.ie/", external: true },
  { label: "Tickets", href: TICKETS_URL, external: true },
  { label: "Safeguarding", href: "/resources#safeguarding" },
];

/** Louth GAA runs memberships and tickets on Clubspot. */
export const accountLinks: NavItem[] = [
  { label: "Sign in", href: TICKETS_URL, external: true },
  { label: "Register", href: TICKETS_URL, external: true },
];

export const shopCards = [
  { title: "Shop Jerseys", image: "/images/shop/home-jersey.jpg" },
  { title: "Shop Training & Leisurewear", image: "/images/shop/training-top.jpg" },
  { title: "Shop Kids", image: "/images/shop/kids-kit.jpg" },
];

export const usefulLinks = [
  {
    title: "Heritage",
    text: "Louth GAA through the decades",
    href: "/history",
    image: "/images/history/2025-cup.jpg",
  },
  {
    title: "Clubs",
    text: "View all clubs",
    href: "/clubs",
    image: "/images/site/st-mochtas-stand.jpg",
  },
  {
    title: "Resources",
    text: "View Resources",
    href: "/resources",
    image: "/images/site/ball-hurley.jpg",
  },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "News",
    links: [
      { label: "Latest news", href: "/news" },
      { label: "Club news", href: "/news?category=Club" },
      { label: "Archive", href: "https://louthgaa.ie/blog/", external: true },
    ],
  },
  {
    title: "Matches",
    links: [
      { label: "Fixtures and results", href: "/fixtures-results" },
      { label: "Match centre", href: "/fixtures-results?view=results" },
      { label: "Tickets", href: TICKETS_URL, external: true },
    ],
  },
  {
    title: "Teams and clubs",
    links: [
      { label: "Senior", href: "/teams/senior-football" },
      { label: "U20", href: "/teams/u20-football" },
      { label: "All clubs", href: "/clubs" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "History", href: "/history" },
      { label: "Roll of honour", href: "/history/roll-of-honour" },
      { label: "Our partners", href: "/partners" },
      { label: "Become a sponsor", href: "/become-a-sponsor" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Contact", href: "/contact" },
];

export const contact = {
  address: ["Louth GAA Centre of Excellence", "Newtowndarver, Readypenny", "Co. Louth, A91 CF62"],
  secretary: "secretary.louth@gaa.ie",
  operations: "operationsmanager.louth@gaa.ie",
  map: "https://www.google.com/maps/search/?api=1&query=53.9321538,-6.4622532",
};

export const resources = [
  {
    id: "safeguarding",
    title: "Safeguarding",
    text: "GAA safeguarding courses and guidance for coaches, volunteers and parents.",
    href: "https://learning.gaa.ie/safeguarding",
  },
  {
    id: "transfers",
    title: "Inter-county transfers",
    text: "How to apply for a transfer into or out of the county.",
    href: "https://louthgaa.ie/inter-county-transfer-application/",
  },
  {
    id: "coaching",
    title: "Coaching and games staff",
    text: "Contacts for the coaching and games team.",
    href: "https://louthgaa.ie/downloads/coaching-and-games-staff/",
  },
  {
    id: "strategic-review",
    title: "Strategic Review",
    text: "The county’s strategic review document (PDF).",
    href: "https://louthgaa.ie/wp-content/uploads/2021/03/Louth-GAA-Strategic-Review-2020-Final-Document.pdf",
  },
];
