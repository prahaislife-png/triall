import type { Metadata } from "next";
import { Caveat, Newsreader } from "next/font/google";
import "./globals.css";
import "./editorial.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"],
  weight: ["200", "300", "400", "700", "800"],
  style: ["normal", "italic"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://chata.book"),
  title: {
    default: "CHATA — The Czech art of leaving the city",
    template: "%s · CHATA",
  },
  description:
    "Not a cabin catalog. A field book on how Czechs actually leave the city. Digital edition in English and Czech.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "CHATA — The Czech art of leaving the city",
    description: "A field book on rest as a craft: wood, water, table, silence.",
    images: ["/images/cover-chata.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} ${hand.variable} h-full antialiased`}>
      <body className="editorial-body min-h-full">{children}</body>
    </html>
  );
}
