import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-barlow-condensed" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-source-sans" });

export const metadata: Metadata = {
  title: "BDF Event Kit",
  description: "The standard set-up for every signing, ceremony, partnership announcement or press moment at Beirut Duty Free.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${barlow.variable} ${barlowCondensed.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
