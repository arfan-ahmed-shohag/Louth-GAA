import type { Metadata } from "next";
import { Anton, Karla } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PartnersStrip } from "@/components/partners-strip";
import "./globals.css";

const heading = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
});

const body = Karla({
  subsets: ["latin", "latin-ext"],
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
      className={`${heading.variable} ${body.variable} antialiased`}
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
      </body>
    </html>
  );
}
