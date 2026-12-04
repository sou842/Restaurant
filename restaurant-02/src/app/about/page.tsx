import type { Metadata } from "next";
import { I, team, timeline } from "@/lib";
import { site } from "@/site";
import { getSiteName } from "@/siteName";
import PageHeader from "@/components/PageHeader";
import Values from "@/components/Values";
import { Photo, PillButton } from "@/components/ui";

export const metadata: Metadata = { title: "Our story" };

export default async function AboutPage() {
  const name = await getSiteName();
  return (
    <>
      <PageHeader eyebrow="Our story" title={<>A good meal.<br />An even better feeling.</>} desc={site.description} />
      <section className="bg-sand px-6 pb-20 sm:px-10">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2">
          <Photo id={I.board} className="h-[380px] rounded-2xl" w={1000} />
          <div className="space-y-4 text-[14px] leading-relaxed text-ink/75">
            <p>{name} began with a simple idea: let beautiful ingredients speak for themselves. Our kitchen follows the rhythm of local farms, turning each harvest into something worth lingering over.</p>
            <p>Come for a favorite dish. Stay for another glass. There&apos;s always room at our table.</p>
            <PillButton href="/menu">See the menu</PillButton>
          </div>
        </div>
      </section>
      <section className="bg-forest px-6 py-20 text-sand sm:px-10">
        <h2 className="text-center font-serif text-[44px] text-lime/90">Our journey</h2>
        <ol className="mx-auto mt-10 grid max-w-[1000px] gap-8 md:grid-cols-4">
          {timeline.map((t) => (
            <li key={t.year} className="border-t border-white/25 pt-4">
              <p className="font-serif text-[30px] text-lime">{t.year}</p>
              <p className="mt-2 text-[12px] leading-relaxed text-white/75">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Values />
      <section className="bg-sand px-6 py-20 text-center sm:px-10">
        <h2 className="font-serif text-[44px] text-forest">The people behind the table</h2>
        <div className="mx-auto mt-10 grid max-w-[800px] gap-8 sm:grid-cols-3">
          {team.map((m) => (
            <div key={m.name}>
              <div className="mx-auto grid size-28 place-items-center rounded-full bg-sage font-serif text-[36px] text-forest">{m.name.split(" ").map((n) => n[0]).join("")}</div>
              <p className="mt-4 text-[14px] font-medium">{m.name}</p>
              <p className="text-[11px] text-ink/60">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
