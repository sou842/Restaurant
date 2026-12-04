import { I, latest } from "@/lib";
import { ArrowLink, Heading, Plate } from "./ui";

function Note({ n }: { n: (typeof latest)[number] }) {
  return (
    <div className="text-[9px] leading-snug">
      <p className="max-w-[170px]">{n.text}</p>
      <div className="mt-6 w-full max-w-[170px]"><ArrowLink href="/offers">{n.tag}</ArrowLink></div>
    </div>
  );
}

export default function Latest() {
  return (
    <section id="latest" className="bg-mint px-6 py-24 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1300px]">
        <Heading className="text-center text-[clamp(40px,6vw,84px)]">View all latest</Heading>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <div className="order-2 grid grid-cols-2 gap-8 lg:order-1 lg:grid-cols-1 lg:gap-14"><Note n={latest[0]} /><Note n={latest[1]} /></div>
          <Plate id={I.kebab} accent="amber" offset="t" className="order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:w-[440px]" w={1000} />
          <div className="order-3 grid grid-cols-2 gap-8 lg:grid-cols-1 lg:justify-items-end lg:gap-14"><Note n={latest[2]} /><Note n={latest[3]} /></div>
        </div>
      </div>
    </section>
  );
}
