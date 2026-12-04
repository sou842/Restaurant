import Image from "next/image";
import { Award, Coffee, Smile, UtensilsCrossed } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import { img, team } from "@/lib";
import { site } from "@/site";

export const metadata = { title: "About" };

const stats = [[UtensilsCrossed, "50", "Food Varieties"], [Award, "7", "Awards"], [Smile, "125K", "Happy Customer"], [Coffee, "3", "Brunch"]] as const;

export default function AboutPage() {
  return (
    <>
      <div className="bg-cream px-5"><PageHeader eyebrow={`About ${site.tagline}`} title="About Us" crumb="About" /></div>
      <div className="px-5"><About /></div>
      <section className="bg-cream px-5 py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(([Icon, n, l]) => (
            <div key={l} className="flex h-[100px] flex-col items-center justify-center rounded-xl bg-navy text-white">
              <span className="text-[30px] font-medium leading-none">{n}</span>
              <span className="mt-2 flex items-center gap-1.5 text-[11px] text-white/50"><Icon size={12} />{l}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-24">
        <p className="text-[12px] font-medium uppercase">{site.tagline}</p>
        <h2 className="mt-3 font-serif text-[54px] leading-none">Meet Our Chefs</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {team.map((t) => (
            <article key={t.name}>
              <div className="relative h-[320px] overflow-hidden rounded-xl">
                <Image src={img(t.img, 700)} alt={t.name} fill sizes="400px" className="object-cover" />
              </div>
              <h3 className="mt-4 text-[17px] font-medium">{t.name}</h3>
              <p className="text-[13px] text-ink/50">{t.role}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
