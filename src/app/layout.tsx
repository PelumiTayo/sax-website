import type { Metadata, Viewport } from "next";
import { Brygada_1918, Sora } from "next/font/google";
import { ViewTransition } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PlayerProvider } from "@/components/Player";
import { site, socials } from "@/content/site";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const brygada = Brygada_1918({ variable: "--font-brygada", subsets: ["latin"], style: ["normal", "italic"] });

/** What browser tabs and link previews say. */
const title = "LumiTunes";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${title}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.artistName,
    title,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "The Lumi Tunes illustrated portrait above the word LUMI" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.realName,
  alternateName: site.artistName,
  jobTitle: site.role,
  description: site.description,
  url: site.url,
  image: `${site.url}/og.jpg`,
  homeLocation: { "@type": "Place", name: site.location },
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${sora.variable} ${brygada.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        <PlayerProvider>
          <Header />
          <ViewTransition>
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          </ViewTransition>
          <Footer />
        </PlayerProvider>
      </body>
    </html>
  );
}
