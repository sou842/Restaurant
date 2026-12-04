import type { Metadata } from "next";
import { I, I2, stats, story } from "@/lib";
import { site } from "@/site";
import { getSiteName } from "@/siteName";
import PageHero from "@/components/PageHero";
import { Heading, Inline, Pill, Plate } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const name = await getSiteName();
  return (
    <>
      <PageHero num="01" title={<>Real <Inline id={I.steak} /> recipes<br />real taste</>} desc={site.description} />
      <section className="bg-white px-6 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Plate id={I2.table} accent="tan" offset="tr" className="mx-auto w-full max-w-[460px]" w={1000} />
          <div>
            <Heading className="text-[clamp(36px,5vw,68px)]">Cooked with<br />patience</Heading>
            <div className="mt-8 max-w-[480px] space-y-4 text-[13px] leading-[1.9] text-ink/75">
              <p>{name} began with a simple idea: serve honest food the way it has always been made. Every dish starts with fresh ingredients, slow cooking and a lot of care.</p>
              <p>Our kitchen cooks over charcoal and our dips and sauces are made by hand each morning. Come for breakfast, stay for lunch, and bring everyone you love.</p>
            </div>
            <div className="mt-8"><Pill href="/menu">See the menu</Pill></div>
          </div>
        </div>
      </section>
      <section className="bg-mint px-6 py-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l}><p className="font-serif text-[clamp(44px,6vw,84px)] leading-none">{s.n}</p><p className="mt-3 text-[11px]">{s.l}</p></div>
          ))}
        </div>
      </section>
      <section className="bg-white px-6 py-24 sm:px-10 lg:px-14">
        <Heading className="text-center text-[clamp(36px,5vw,68px)]">Our story</Heading>
        <ol className="mx-auto mt-14 grid max-w-[1100px] gap-10 md:grid-cols-3">
          {story.map((s, i) => (
            <li key={s.year} className="border-t border-ink/70 pt-5">
              <p className="text-[12px]">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-serif text-[44px] uppercase leading-none">{s.year}</p>
              <p className="mt-4 text-[12px] leading-[1.9] text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
