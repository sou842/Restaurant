import { I, categories } from "@/lib";
import { ArrowLink, CircleButton, Heading, Plate } from "./ui";

export default function Categories() {
  return (
    <section id="categories" className="bg-white px-6 pb-24 pt-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex items-center justify-between gap-6">
          <span className="text-[12px]">02</span>
          <Heading className="text-[clamp(40px,7vw,96px)]">Our categories</Heading>
          <p className="hidden max-w-[130px] text-[9px] leading-snug sm:block">All grilled to perfection over charcoal our dips and sauces</p>
        </div>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-3">
          <Plate id={I.salad} accent="leaf" offset="tl" className="mx-auto w-[200px] md:justify-self-start" />
          <div className="mx-auto w-full max-w-[300px]">{categories.map((c) => <ArrowLink key={c} href="/menu">{c}</ArrowLink>)}</div>
          <Plate id={I.greens} accent="amber" offset="tl" className="mx-auto w-[190px] md:justify-self-end" />
        </div>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-3">
          <p className="mx-auto max-w-[220px] text-[10px] leading-relaxed text-ink/80 md:mx-0">We understand that every event is unique, and we work closely with you to customize our catering menu to suit your specific needs</p>
          <Plate id={I.rice} accent="tan" offset="tl" className="mx-auto w-[210px]" />
          <CircleButton href="/offers" className="mx-auto size-[76px] md:mx-0 md:justify-self-end">Explore<br />More</CircleButton>
        </div>
      </div>
    </section>
  );
}
