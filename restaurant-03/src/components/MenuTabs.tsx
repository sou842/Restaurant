"use client";

import { useState } from "react";
import { menu } from "@/lib";
import { Plate } from "./ui";

export default function MenuTabs() {
  const [active, setActive] = useState(0);
  const cat = menu[active];
  return (
    <section className="bg-white px-6 py-20 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-wrap justify-center gap-2">
          {menu.map((m, i) => (
            <button key={m.name} onClick={() => setActive(i)} className={`h-10 rounded-full border px-5 text-[11px] uppercase transition ${i === active ? "border-ink bg-ink text-white" : "border-ink/40 hover:border-ink"}`}>{m.name}</button>
          ))}
        </div>
        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Plate key={cat.img} id={cat.img} accent={cat.accent} offset="tl" className="mx-auto w-full max-w-[400px]" w={1000} />
          <div>
            <h2 className="font-serif text-[clamp(36px,5vw,64px)] uppercase leading-none">{cat.name}</h2>
            <ul className="mt-8 border-t border-ink/70">
              {cat.items.map((d) => (
                <li key={d.name} className="flex items-baseline justify-between gap-6 border-b border-ink/20 py-5">
                  <div>
                    <p className="text-[15px] font-medium">{d.name}</p>
                    <p className="mt-1 text-[12px] text-ink/60">{d.desc}</p>
                  </div>
                  <span className="font-serif text-[24px]">{d.price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[11px] text-ink/60">Please tell us about any allergies or dietary needs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
