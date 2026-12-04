import type { Metadata } from "next";
import { I, offers } from "@/lib";
import PageHero from "@/components/PageHero";
import { Inline, Pill, Plate } from "@/components/ui";

export const metadata: Metadata = { title: "Offers" };

export default function OffersPage() {
  return (
    <>
      <PageHero num="02" title={<>View all <Inline id={I.pasta} /> latest</>} desc="Seasonal deals and little treats. Mention the offer when you book or order." />
      <section className="bg-mint px-6 py-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o, i) => (
            <article key={o.title} className="text-center">
              <Plate id={o.img} accent={(["amber", "leaf", "tan"] as const)[i % 3]} offset="tl" className="mx-auto w-[210px]" />
              <p className="mt-10 text-[10px] uppercase text-ink/60">{o.tag}</p>
              <h2 className="mt-2 font-serif text-[34px] uppercase leading-none">{o.title}</h2>
              <p className="mt-3 inline-block rounded-full bg-amber px-4 py-1 text-[11px] font-medium">{o.off}</p>
              <p className="mx-auto mt-4 max-w-[280px] text-[12px] leading-[1.9] text-ink/70">{o.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-20 text-center"><Pill href="/book">Book a table</Pill></div>
      </section>
    </>
  );
}
