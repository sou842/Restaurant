import { site } from "@/site";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import { dishes, img } from "@/lib";

export default function PopularDishes() {
  return (
    <section className="mx-auto mt-28 max-w-[1200px]">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[12px] font-medium uppercase">{site.tagline}</p>
          <h2 className="mt-3 font-serif text-[58px] leading-none">Popular Dishes</h2>
        </div>
        <div className="flex gap-3">
          <button aria-label="Previous" className="grid size-10 place-items-center rounded-full border border-ink/15 bg-white"><ChevronLeft size={18} /></button>
          <button aria-label="Next" className="grid size-10 place-items-center rounded-full bg-ink text-white"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {dishes.map((d) => (
          <DishCard key={d.name} d={d} />
        ))}
      </div>
    </section>
  );
}

export function DishCard({ d }: { d: (typeof dishes)[number] }) {
  return (
          <article className="rounded-xl bg-white p-5 shadow-[0_2px_14px_rgba(0,0,0,0.06)]">
            <div className="relative h-[175px] overflow-hidden rounded-lg bg-neutral-100">
              <Image src={img(d.img, 500)} alt={d.name} fill sizes="260px" className="object-cover" />
              <span className={`absolute right-3 top-3 grid size-8 place-items-center rounded-full ${d.liked ? "bg-brand" : "bg-white"}`}>
                <Heart size={14} className={d.liked ? "fill-white text-white" : "text-ink/50"} />
              </span>
            </div>
            <h3 className="mt-5 text-[15px] font-medium leading-snug">{d.name}</h3>
            <div className="mt-3 flex gap-1 text-brand">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="fill-brand" />)}
            </div>
            <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-ink/60">{d.desc}</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-[18px] font-medium">{d.price}</span>
              <button className={`rounded border px-5 py-2.5 text-[12.5px] font-medium ${d.dark ? "border-ink bg-ink text-white" : "border-ink/70"}`}>Add To Cart</button>
            </div>
          </article>
  );
}
