import type { Metadata } from "next";
import { I } from "@/lib";
import PageHeader from "@/components/PageHeader";
import Experiences from "@/components/Experiences";
import { Photo, PillButton } from "@/components/ui";

export const metadata: Metadata = { title: "Experiences" };

const more = [
  { title: "Sunday brunch", img: I.lunch, desc: "Slow mornings, seasonal plates and endless coffee, every Sunday until 2 PM." },
  { title: "Chef's tasting", img: I.plate, desc: "Five courses that follow the week's harvest, with optional wine pairings." },
  { title: "Garden terrace", img: I.garden, desc: "Dine outside among the herbs. Perfect for long lunches and golden-hour dinners." },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader eyebrow="Make yourself at home" title="Ways to gather" desc="From an everyday lunch to a milestone celebration, there's a seat for every occasion." />
      <Experiences />
      <section className="bg-white px-6 py-20 sm:px-10">
        <div className="mx-auto grid max-w-[1100px] gap-6 sm:grid-cols-3">
          {more.map((m) => (
            <article key={m.title}>
              <Photo id={m.img} className="h-[240px] rounded-xl" w={700} />
              <h3 className="mt-4 font-serif text-[28px] text-forest">{m.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-ink/65">{m.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center"><PillButton href="/book">Reserve your experience</PillButton></div>
      </section>
    </>
  );
}
