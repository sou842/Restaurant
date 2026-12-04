"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { I, img, reviews } from "@/lib";
import { Eyebrow, H2 } from "./ui";

export default function Reviews() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const next = (d: number) => setI((i + d + reviews.length) % reviews.length);

  return (
    <section className="bg-sand px-6 pb-24 pt-8 text-center sm:px-10">
      <Eyebrow>Make yourself at home</Eyebrow>
      <H2 className="mt-4 text-forest">A place people come back to.</H2>

      <div className="mx-auto mt-14 grid max-w-[800px] items-center gap-10 text-left md:grid-cols-[250px_1fr]">
        <div className="rounded-xl bg-lime p-6 text-center">
          <p className="font-serif text-[52px] leading-none text-forest">4.7/5</p>
          <p className="mt-3 text-[10px] text-ink/70">Average rating from our customers</p>
          <div className="mt-6 flex justify-center -space-x-2">
            {[I.table, I.lunch, I.garden, I.dining].map((id) => (
              <span key={id} className="size-6 rounded-full border-2 border-lime bg-cover" style={{ backgroundImage: `url(${img(id, 80)})` }} />
            ))}
          </div>
          <p className="mt-2 text-[9px] text-ink/60">Trusted by 12K+ Customers</p>
        </div>

        <div>
          <p className="text-[10px] text-ink/50">{String(i + 1).padStart(2, "0")}/{String(reviews.length).padStart(2, "0")}</p>
          <p className="mt-3 flex gap-0.5 text-orange-500">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={12} className="fill-current" />)}</p>
          <blockquote className="mt-3 text-[22px] font-medium leading-snug text-forest">“{r.quote}”</blockquote>
          <div className="mt-8 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium">{r.name}</p>
              <p className="text-[10px] text-ink/50">{r.role}</p>
            </div>
            <div className="flex gap-2">
              <button aria-label="Previous" onClick={() => next(-1)} className="grid size-7 place-items-center rounded-full bg-lime text-forest"><ArrowLeft size={12} /></button>
              <button aria-label="Next" onClick={() => next(1)} className="grid size-7 place-items-center rounded-full bg-forest text-white"><ArrowRight size={12} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
