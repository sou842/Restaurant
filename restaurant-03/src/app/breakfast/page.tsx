import type { Metadata } from "next";
import { I2, menu } from "@/lib";
import PageHero from "@/components/PageHero";
import { Inline, Pill, Plate } from "@/components/ui";

export const metadata: Metadata = { title: "Hearty breakfast" };

const gallery = [
  { img: I2.pancakes, accent: "amber" as const }, { img: I2.eggs, accent: "leaf" as const }, { img: I2.frenchToast, accent: "tan" as const },
];

export default function BreakfastPage() {
  const items = menu[0].items;
  return (
    <>
      <PageHero num="01" title={<>Hearty <Inline id={I2.breakfast} /> breakfast</>} desc="One of our specialties. Served every morning, with fresh bread, strong coffee and plenty of time." />
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1100px] gap-16 md:grid-cols-3">
          {gallery.map((g) => <Plate key={g.img} id={g.img} accent={g.accent} offset="tl" className="mx-auto w-[200px]" />)}
        </div>
      </section>
      <section className="bg-mint px-6 py-20 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[800px]">
          <ul className="border-t border-ink/70">
            {items.map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-6 border-b border-ink/20 py-6">
                <div><p className="font-serif text-[28px] uppercase leading-none">{d.name}</p><p className="mt-2 text-[12px] text-ink/65">{d.desc}</p></div>
                <span className="font-serif text-[26px]">{d.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[11px] text-ink/60">Breakfast is served 8:00 – 11:30 AM on weekdays and until 2 PM on Sunday.</p>
          <div className="mt-10 text-center"><Pill href="/book">Reserve a breakfast table</Pill></div>
        </div>
      </section>
    </>
  );
}
