import { I } from "@/lib";
import { site } from "@/site";
import { CircleButton, Heading, Inline, Plate } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="bg-paper px-6 pb-20 pt-6 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1300px]">
        <Heading as="h1" className="text-center text-[clamp(44px,10.5vw,148px)]">
          Simple <Inline id={I.salad} /> and<br />tasty recipes
        </Heading>

        <div className="mt-14 grid items-end gap-10 md:grid-cols-[auto_1fr_auto]">
          <Plate id={I.sushi} accent="amber" offset="tl" className="mx-auto w-[230px] md:w-[250px]" />

          <div className="relative md:pt-16">
            <CircleButton href="/menu" className="mx-auto size-[88px] md:absolute md:-top-4 md:left-[20%]">Explore<br />Dishes</CircleButton>
            <p className="mt-6 text-[14px] md:mt-0">01</p>
            <div className="mt-3 grid grid-cols-1 border-t border-ink/70 md:grid-cols-[1fr_auto]">
              <p className="max-w-[360px] py-6 text-[13px] leading-[2] md:pr-10">{site.description}</p>
              <div className="hidden w-px bg-ink/70 md:-mt-16 md:block" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-5 md:items-end">
            <div className="flex flex-col items-center text-[10px]">
              <div className="flex -space-x-2">
                {["A", "B", "C"].map((c, i) => <span key={c} className={`grid size-7 place-items-center rounded-full border-2 border-paper text-[10px] font-medium text-white ${["bg-leaf", "bg-amber", "bg-ink"][i]}`}>{c}</span>)}
              </div>
              <p className="mt-2">25K well reviews</p>
            </div>
            <Plate id={I.caprese} accent="leaf" offset="br" className="w-[130px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
