import type { Metadata } from "next";
import { I } from "@/lib";
import PageHero from "@/components/PageHero";
import MenuTabs from "@/components/MenuTabs";
import { Inline } from "@/components/ui";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <PageHero num="01" title={<>Our <Inline id={I.kebab} /> menu</>} desc="All grilled to perfection over charcoal. Our dips and sauces are made fresh every morning." />
      <MenuTabs />
    </>
  );
}
