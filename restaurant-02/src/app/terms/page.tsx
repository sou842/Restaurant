import type { Metadata } from "next";
import { legal } from "@/lib";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" />
      <section className="bg-sand px-6 pb-24 sm:px-10">
        <div className="mx-auto max-w-[680px] space-y-8">
          {legal.terms.map(([h, t]) => (
            <div key={h}>
              <h2 className="font-serif text-[28px] text-forest">{h}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink/70">{t}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
