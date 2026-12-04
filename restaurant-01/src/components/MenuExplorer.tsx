"use client";

import { useState } from "react";
import Image from "next/image";
import { Flame, Leaf, Sparkles, Star } from "lucide-react";
import { img } from "@/lib";
import { menuData } from "@/menuData";

const tagStyle = {
  Popular: { cls: "bg-brand text-white", Icon: Star },
  Spicy: { cls: "bg-red-500 text-white", Icon: Flame },
  Vegan: { cls: "bg-emerald-600 text-white", Icon: Leaf },
  New: { cls: "bg-ink text-white", Icon: Sparkles },
} as const;

export default function MenuExplorer() {
  const cats = Object.keys(menuData);
  const [active, setActive] = useState(cats[0]);

  return (
    <div className="mx-auto max-w-[1200px]">
      <div role="tablist" className="flex flex-wrap justify-center gap-3">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full px-6 py-3 text-[14px] font-medium transition ${
              active === c ? "bg-brand text-white shadow-md" : "bg-white text-ink/70 hover:text-brand"
            }`}
          >
            {c}
            <span className={`ml-2 text-[11px] ${active === c ? "text-white/70" : "text-ink/40"}`}>{menuData[c].length}</span>
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {menuData[active].map((it) => {
          const t = it.tag ? tagStyle[it.tag] : null;
          return (
            <article key={it.name} className="flex gap-3 rounded-xl bg-white p-3 sm:gap-5 sm:p-4 shadow-[0_2px_14px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.09)]">
              <div className="relative size-[84px] sm:size-[120px] shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                <Image src={img(it.img, 300)} alt={it.name} fill sizes="120px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-[16px] font-medium leading-snug">{it.name}</h3>
                  <span className="mb-1 flex-1 border-b border-dashed border-ink/20" />
                  <span className="text-[18px] font-medium text-brand">{it.price}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{it.desc}</p>
                {t && (
                  <span className={`mt-3 inline-flex w-fit items-center gap-1 rounded px-2 py-1 text-[10px] font-semibold uppercase ${t.cls}`}>
                    <t.Icon size={10} />{it.tag}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
