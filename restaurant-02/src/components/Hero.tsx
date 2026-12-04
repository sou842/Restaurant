import Image from "next/image";
import { Leaf, Star, UtensilsCrossed } from "lucide-react";
import { I, img } from "@/lib";
import { navLinks, site } from "@/site";
import { PillButton, Photo } from "./ui";

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#top" className={`flex items-center gap-2 font-serif text-[28px] ${light ? "text-white" : "text-forest"}`}>
      <Leaf size={18} /> {site.name.toLowerCase()}.
    </a>
  );
}

export default function Hero() {
  return (
    <section id="top" className="rounded-t-[28px] bg-sand px-6 pb-16 pt-5 sm:px-10">
      <header className="flex items-center justify-between">
        <nav className="hidden gap-6 text-[12px] md:flex">
          {navLinks.map((l) => <a key={l.href} href={l.href} className="hover:text-forest/60">{l.label}</a>)}
        </nav>
        <div className="md:absolute md:left-1/2 md:-translate-x-1/2"><Logo /></div>
        <a href="#visit" className="ml-auto flex items-center gap-2 rounded-full bg-forest py-1.5 pl-4 pr-1.5 text-[12px] text-white">
          Book a table <span className="grid size-6 place-items-center rounded-full bg-white text-forest"><UtensilsCrossed size={11} /></span>
        </a>
      </header>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr_0.8fr]">
        <div>
          <p className="text-[11px] text-ink/60">[[ {site.tagline} ]]</p>
          <h1 className="mt-5 font-serif text-[56px] leading-[1.02] text-forest sm:text-[72px]">
            Good food.<br />Rooted in<br />the season.
          </h1>
          <Photo id={I.board} className="mt-8 h-[140px] w-[300px] rounded-xl" w={600} />
          <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-ink/70">{site.description}</p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="relative size-full overflow-hidden rounded-full shadow-2xl">
            <Image src={img(I.plate, 1000)} alt="Seasonal plate" fill priority sizes="460px" className="object-cover" />
          </div>
          <div className="absolute -bottom-2 left-2 grid size-[96px] place-items-center rounded-full bg-forest text-center text-[9px] uppercase leading-tight text-lime">
            <span>Fresh from<br />the season</span>
          </div>
        </div>

        <div className="space-y-6 lg:justify-self-end">
          <div className="w-[240px] rounded-xl bg-white p-2.5 shadow-md">
            <Photo id={I.kebab} className="h-[120px] rounded-lg" w={500} />
            <p className="mt-3 text-[12px] font-medium">Seasonal kebab</p>
            <p className="text-[10px] text-ink/50">Fresh spring flavors<br />Peas, asparagus and pecorino cheese</p>
          </div>
          <div className="w-[240px] text-[12px]">
            <p className="flex items-center gap-2 font-medium">Rating
              <span className="flex text-orange-500">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} className="fill-current" />)}</span>
            </p>
            <p className="mt-1 text-[10px] text-ink/50">Trusted globally by our clients</p>
            <div className="mt-3"><PillButton href="#menu">Explore the menu</PillButton></div>
          </div>
        </div>
      </div>
    </section>
  );
}
