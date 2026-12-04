import type { Metadata } from "next";
import { I, I2, services } from "@/lib";
import PageHero from "@/components/PageHero";
import Rows from "@/components/Rows";
import { Inline, Pill, Plate } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero num="02" title={<>Made for <Inline id={I2.feast} /> every<br />occasion</>} desc="From a quiet breakfast to a banquet for thirty, we cook it all." />
      <section className="bg-white px-6 pb-24 sm:px-10 lg:px-14"><Rows items={services} /></section>
      <section className="bg-mint px-6 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-serif text-[clamp(36px,5vw,68px)] uppercase leading-none">Planning an event?</h2>
            <p className="mt-5 max-w-[420px] text-[13px] leading-[1.9]">Tell us the date, the number of guests and what you have in mind. We will send a menu and a quote within a day.</p>
            <div className="mt-8"><Pill href="/contact">Get in touch</Pill></div>
          </div>
          <Plate id={I.shrimp} accent="amber" offset="tr" className="mx-auto w-[260px]" />
        </div>
      </section>
    </>
  );
}
