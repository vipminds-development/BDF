import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import "./globals.css";
import "./ui.css";

export const metadata: Metadata = {
  title: "BDF",
  description: "Beirut Duty Free — First & Last campaign media kit.",
  icons: { icon: "/brand/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
