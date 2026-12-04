"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Leaf, Sprout, Sun } from "lucide-react";
import { I, img, values } from "@/lib";

const icons = { sprout: Sprout, leaf: Leaf, heart: Heart, sun: Sun } as const;

export default function Values() {
  const [i, setI] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const go = (n: number) => {
    const k = (n + values.length) % values.length;
    setI(k);
    rail.current?.children[k]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section className="relative overflow-hidden bg-forest-deep px-6 py-20 text-white sm:px-10" style={{ backgroundImage: `linear-gradient(90deg, rgba(18,41,31,.55), rgba(18,41,31,.85)), url(${img(I.farm, 1600)})`, backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="mx-auto max-w-[1200px]">
        <h2 className="font-serif text-[48px] leading-[1.05] text-white/90 sm:text-[60px]">Good things grow<br />close to home.</h2>
        <p className="mt-3 max-w-[380px] text-[12px] text-white/70">Our most important relationships begin long before an ingredient reaches the kitchen.</p>

        <div ref={rail} className="mt-16 flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none]">
          {values.map((v, k) => {
            const Icon = icons[v.icon as keyof typeof icons];
            return (
              <article key={v.title} className={`h-[230px] w-[290px] shrink-0 rounded-2xl border border-white/20 bg-white/15 p-5 backdrop-blur-md transition ${k === i ? "ring-1 ring-lime/70" : ""}`}>
                <span className="grid size-9 place-items-center rounded bg-lime text-forest"><Icon size={16} /></span>
                <h3 className="mt-16 font-serif text-[24px]">{v.title}</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-white/75">{v.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            <button aria-label="Previous" onClick={() => go(i - 1)} className="grid size-9 place-items-center rounded-full bg-white/20 hover:bg-white/30"><ChevronLeft size={16} /></button>
            <button aria-label="Next" onClick={() => go(i + 1)} className="grid size-9 place-items-center rounded-full bg-white text-forest"><ChevronRight size={16} /></button>
          </div>
          <div className="flex gap-2 text-[11px]">
            {values.map((_, k) => (
              <button key={k} onClick={() => go(k)} className={`rounded px-2.5 py-1 ${k === i ? "bg-lime text-forest" : "bg-white/15"}`}>{String(k + 1).padStart(2, "0")}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
