import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { site } from "@/site";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: `${site.name} – Good food. Rooted in the season.`,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
