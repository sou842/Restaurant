import type { Metadata } from "next";
import { I, posts } from "@/lib";
import PageHeader from "@/components/PageHeader";
import { Photo } from "@/components/ui";

export const metadata: Metadata = { title: "Journal" };

const all = [
  ...posts,
  { tag: "On the farm", title: "Meet the growers behind our spring menu", date: "August 14 · 6 min read", img: I.farm },
  { tag: "In season", title: "Five ways to love a bowl of fresh greens", date: "August 2 · 3 min read", img: I.bowl },
  { tag: "At the table", title: "How to plan a dinner worth remembering", date: "July 21 · 4 min read", img: I.dining },
];

export default function JournalPage() {
  return (
    <>
      <PageHeader eyebrow="Notes from the kitchen" title="A little food for thought." desc="Stories from the farms, the kitchen and the table." />
      <section className="bg-sand px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-[1100px] gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((p) => (
            <article key={p.title}>
              <Photo id={p.img} className="h-[240px] rounded-xl" w={700} />
              <p className="mt-4 text-[9px] font-medium uppercase text-ink/60">{p.tag}</p>
              <h2 className="mt-2 text-[15px] font-medium leading-snug">{p.title}</h2>
              <p className="mt-2 text-[10px] text-ink/50">{p.date}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
