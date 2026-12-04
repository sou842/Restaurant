import type { Metadata } from "next";
import { Leaf } from "lucide-react";
import { fullMenu } from "@/lib";
import PageHeader from "@/components/PageHeader";
import { PillButton } from "@/components/ui";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <PageHeader eyebrow="Fresh from the kitchen" title="The full menu" desc="Our menu changes with the harvest. Here is what we're cooking right now." />
      <section className="bg-white px-6 py-16 sm:px-10">
        <div className="mx-auto grid max-w-[1000px] gap-14 md:grid-cols-2">
          {Object.entries(fullMenu).map(([cat, items]) => (
            <div key={cat}>
              <h2 className="border-b border-ink/10 pb-3 font-serif text-[36px] text-forest">{cat}</h2>
              <ul className="mt-5 space-y-5">
                {items.map((d) => (
                  <li key={d.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[14px] font-medium">{d.name}
                        {d.tag && <span className="ml-2 rounded bg-lime px-1.5 py-0.5 text-[9px] font-medium uppercase text-forest">{d.tag}</span>}
                      </h3>
                      <span className="text-[14px]">{d.price}</span>
                    </div>
                    <p className="mt-1 text-[12px] text-ink/60">{d.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-14 flex items-center justify-center gap-2 text-center text-[11px] text-ink/70"><Leaf size={12} /> Please tell us about any allergies or dietary needs.</p>
        <div className="mt-6 text-center"><PillButton href="/book">Book a table</PillButton></div>
      </section>
    </>
  );
}
