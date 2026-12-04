import type { Metadata } from "next";
import { I } from "@/lib";
import { site } from "@/site";
import PageHero from "@/components/PageHero";
import { ContactForm } from "@/components/Forms";
import { Inline } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero num="04" title={<>Let&apos;s <Inline id={I.caprese} /> connect</>} desc="Questions, private events or just a kind word. Drop us a line." />
      <section className="bg-mint px-6 py-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-8 text-[13px] leading-relaxed">
            <div><p className="text-[11px] text-ink/50">Visit</p><p>{site.address[0]}<br />{site.address[1]}</p></div>
            <div><p className="text-[11px] text-ink/50">Say hello</p><p>{site.phone}<br />{site.email}</p></div>
            <div><p className="text-[11px] text-ink/50">Opening hours</p>{site.hours.map((h) => <p key={h.days}>{h.days} · {h.time}</p>)}</div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
