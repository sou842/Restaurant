import type { Metadata } from "next";
import { I, safety } from "@/lib";
import PageHero from "@/components/PageHero";
import Rows from "@/components/Rows";
import { Inline } from "@/components/ui";

export const metadata: Metadata = { title: "Health & Safety" };

export default function SafetyPage() {
  return (
    <>
      <PageHero num="03" title={<>Health <Inline id={I.greens} /> &amp;<br />safety</>} desc="Good food starts with care. This is how we look after every guest who sits at our tables." />
      <section className="bg-white px-6 pb-24 sm:px-10 lg:px-14"><Rows items={safety} /></section>
      <section className="bg-mint px-6 py-16 text-center sm:px-10 lg:px-14">
        <p className="mx-auto max-w-[520px] text-[13px] leading-[1.9]">Have an allergy or a special dietary need? Tell your server or mention it when you book, and our kitchen will take care of the rest.</p>
      </section>
    </>
  );
}
