import Link from "next/link";
import { posts } from "@/lib";
import { Eyebrow, H2, Photo, PillButton } from "./ui";

export default function Journal() {
  return (
    <section id="journal" className="bg-sand px-6 pb-24 text-center sm:px-10">
      <Eyebrow>Notes from the kitchen</Eyebrow>
      <H2 className="mt-4 text-forest">A little food for thought.</H2>
      <div className="mx-auto mt-12 grid max-w-[1100px] gap-6 text-left sm:grid-cols-3">
        {posts.map((p) => (
          <article key={p.title}>
            <Photo id={p.img} className="h-[240px] rounded-xl" w={700} />
            <p className="mt-4 text-[9px] font-medium uppercase text-ink/60">{p.tag}</p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <h3 className="text-[13px] font-medium leading-snug">{p.title}</h3>
              <Link href="/journal" className="shrink-0 text-[10px] text-forest underline">Read More</Link>
            </div>
            <p className="mt-2 text-[10px] text-ink/50">{p.date}</p>
          </article>
        ))}
      </div>
      <div className="mt-10"><PillButton href="/journal">Explore the journal</PillButton></div>
    </section>
  );
}
