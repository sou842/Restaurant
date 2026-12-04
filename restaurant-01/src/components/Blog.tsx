import { site } from "@/site";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { img, posts } from "@/lib";

export default function Blog() {
  return (
    <section className="mx-auto max-w-[1200px] pb-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[12px] font-medium uppercase">{site.tagline}</p>
          <h2 className="mt-3 font-serif text-[54px] leading-none">Latest Blog Posts</h2>
        </div>
        <div className="flex gap-3">
          <button aria-label="Previous" className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white"><ChevronLeft size={16} /></button>
          <button aria-label="Next" className="grid size-9 place-items-center rounded-full bg-ink text-white"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {posts.map((p) => (
          <article key={p.title}>
            <div className="relative h-[230px] overflow-hidden rounded-xl">
              <Image src={img(p.img, 700)} alt={p.title} fill sizes="400px" className="object-cover" />
            </div>
            <h3 className="mt-4 text-[15px] font-medium leading-snug">{p.title}</h3>
            <p className="mt-2 text-[11px] text-ink/50">{p.date}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
