import type { Metadata } from "next";
import { Anton, Archivo, Karla } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PartnersStrip } from "@/components/partners-strip";
import { WarmPages } from "@/components/warm-pages";
import "./globals.css";

/** Wide surname on the player cards. Only squad pages need it. */
const wide = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  preload: false,
  variable: "--font-surname",
});

const heading = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
});

const body = Karla({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: { default: "Louth GAA", template: "%s | Louth GAA" },
  description:
    "News, fixtures, results, teams and clubs from Louth GAA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IE"
      className={`${heading.variable} ${body.variable} ${wide.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 bg-white px-4 py-3 font-semibold focus:not-sr-only focus:absolute"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <PartnersStrip />
        <Footer />
        <BackToTop />
        <WarmPages />
      </body>
    </html>
  );
}
