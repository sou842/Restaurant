import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { I } from "@/lib";
import { Eyebrow, H2, Photo } from "./ui";

const cards = [
  { bg: "bg-lime", label: "The dining room & terrace", title: "Your everyday escape", img: I.garden, desc: "Long lunches, spontaneous dinners, and one more glass on our sunlit terrace. Settle in. We'll take care of the rest.", cta: "Find a table" },
  { bg: "bg-sage", label: "Private dining · up to 24 guests", title: "Something to celebrate", img: I.dining, desc: "From milestone moments to just-because gatherings, our private room makes every occasion feel personal.", cta: "Plan your gathering" },
];

export default function Experiences() {
  return (
    <section id="experiences" className="bg-sand px-6 py-24 text-center sm:px-10">
      <Eyebrow>Make yourself at home</Eyebrow>
      <H2 className="mt-4 text-forest">For the everyday. And<br />the unforgettable.</H2>
      <div className="mx-auto mt-12 grid max-w-[900px] gap-6 text-left md:grid-cols-2">
        {cards.map((c) => (
          <article key={c.title} className={`rounded-2xl p-5 ${c.bg}`}>
            <p className="text-[9px] uppercase text-ink/60">{c.label}</p>
            <h3 className="mt-3 font-serif text-[28px] leading-none text-forest">{c.title}</h3>
            <Photo id={c.img} className="mt-4 h-[230px] rounded-lg" w={800} />
            <p className="mt-4 text-[12px] leading-relaxed text-ink/70">{c.desc}</p>
            <Link href="/book" className="mt-4 inline-flex items-center gap-2 border-b border-forest pb-1 text-[11px] font-medium text-forest">
              {c.cta} <ArrowRight size={12} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
