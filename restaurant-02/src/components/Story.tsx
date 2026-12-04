import { I } from "@/lib";
import { getSiteName } from "@/siteName";
import { Photo, PillButton } from "./ui";

export default async function Story() {
  const name = await getSiteName();
  return (
    <section id="story" className="relative bg-forest px-6 py-24 text-sand sm:px-10">
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.9fr_1.4fr]">
        <div className="relative">
          <h2 className="font-serif text-[52px] leading-[1.05] text-lime/90 sm:text-[64px]">A good meal.<br />An even better feeling.</h2>
          <Photo id={I.orange} className="mt-16 h-[220px] w-[190px] rounded-lg" w={500} />
        </div>
        <div>
          <Photo id={I.board} className="h-[300px] w-full rounded-xl sm:h-[330px]" w={1200} />
          <div className="mt-8 grid items-end gap-8 sm:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-[14px] leading-relaxed text-white/85">
              <p>{name} began with a simple idea: let beautiful ingredients speak for themselves. Our kitchen follows the rhythm of local farms, turning each harvest into something worth lingering over.</p>
              <p>Come for a favorite dish. Stay for another glass. There&apos;s always room at our table.</p>
              <PillButton tone="light" href="/about">Get to know {name}</PillButton>
            </div>
            <Photo id={I.dining} className="h-[130px] rounded-lg" w={600} />
          </div>
        </div>
      </div>
    </section>
  );
}
