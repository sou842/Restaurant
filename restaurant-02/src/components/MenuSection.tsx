"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Leaf } from "lucide-react";
import { img, menuTabs } from "@/lib";
import { Eyebrow, H2, PillButton } from "./ui";

export default function MenuSection() {
  const tabs = Object.keys(menuTabs);
  const [active, setActive] = useState(tabs[0]);
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section id="menu" className="bg-white px-6 py-24 text-center sm:px-10">
      <Eyebrow>Fresh from the kitchen</Eyebrow>
      <H2 className="mt-4 text-forest">The season, on a plate.</H2>
      <p className="mt-3 text-[12px] text-ink/60">Familiar favorites. Fresh discoveries. A few of the dishes we&apos;re loving right now.</p>

      <div className="mt-6 inline-flex flex-wrap justify-center gap-1 rounded-full bg-sage/70 p-1 text-[11px]">
        {tabs.map((t) => (
          <button key={t} onClick={() => { setActive(t); rail.current?.scrollTo({ left: 0 }); }}
            className={`rounded-full px-4 py-1.5 transition ${active === t ? "bg-lime font-medium text-forest" : "text-ink/70"}`}>{t}</button>
        ))}
      </div>

      <div ref={rail} className="mx-auto mt-10 flex max-w-[1200px] snap-x gap-5 overflow-x-auto pb-4 text-left [scrollbar-width:none]">
        {menuTabs[active].map((d) => (
          <article key={d.name} className="group relative h-[360px] w-[260px] shrink-0 snap-start overflow-hidden rounded-xl text-white sm:w-[280px]">
            <Image src={img(d.img, 700)} alt={d.name} fill sizes="280px" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            {d.tag && <span className="absolute left-3 top-3 rounded bg-white/90 px-2 py-1 text-[9px] font-medium uppercase text-forest">{d.tag}</span>}
            <div className="absolute inset-x-4 bottom-4">
              <div className="flex items-end justify-between gap-3">
                <h3 className="font-serif text-[26px] leading-none">{d.name}</h3>
                <span className="text-[18px] font-light">{d.price}</span>
              </div>
              <p className="mt-2 text-[11px] text-white/80">{d.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 flex items-center justify-center gap-2 text-[11px] text-ink/70">
        <Leaf size={12} /> Our menu changes with the harvest. Please tell us about any dietary needs.
      </p>
      <div className="mt-5"><PillButton href="/menu">View the full menu</PillButton></div>
    </section>
  );
}
