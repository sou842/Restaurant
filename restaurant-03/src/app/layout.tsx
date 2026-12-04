import type { Metadata } from "next";
import { DM_Sans, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import { site } from "@/site";
import { getSiteName } from "@/siteName";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const display = Bodoni_Moda({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500"] });

export async function generateMetadata(): Promise<Metadata> {
  const name = await getSiteName();
  return { title: `${name} – Simple and tasty recipes`, description: site.description };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const name = await getSiteName();
  return (
    <html lang="en" className={`${body.variable} ${display.variable} antialiased`}>
      <body>
        <Header name={name} />
        <main className="overflow-x-clip">{children}</main>
        <Footer name={name} />
      </body>
    </html>
  );
}
