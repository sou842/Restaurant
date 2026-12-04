import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { site } from "@/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSiteName } from "@/siteName";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500"] });

export async function generateMetadata(): Promise<Metadata> {
  const name = await getSiteName();
  return {
    title: { default: `${name} – Good food. Rooted in the season.`, template: `%s · ${name}` },
    description: site.description,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const name = await getSiteName();
  return (
    <html lang="en" className={`${body.variable} ${display.variable} antialiased`}>
      <body>
        <Navbar name={name} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
