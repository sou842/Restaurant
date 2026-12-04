import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { img, posts } from "@/lib";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const all = [...posts, ...posts];
  return (
    <div className="px-5 pb-24">
      <PageHeader eyebrow="Our Journal" title="Latest Blog Posts" crumb="Blog" />
      <div className="mx-auto grid max-w-[1200px] gap-x-6 gap-y-12 sm:grid-cols-3">
        {all.map((p, i) => (
          <article key={i}>
            <div className="relative h-[230px] overflow-hidden rounded-xl">
              <Image src={img(p.img, 700)} alt={p.title} fill sizes="400px" className="object-cover" />
            </div>
            <h3 className="mt-4 text-[15px] font-medium leading-snug">{p.title}</h3>
            <p className="mt-2 text-[11px] text-ink/50">{p.date}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
