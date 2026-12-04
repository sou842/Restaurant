import { Heading } from "./ui";

export default function PageHero({ num, title, desc }: { num: string; title: React.ReactNode; desc?: string }) {
  return (
    <section className="bg-paper px-6 pb-16 pt-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1300px] text-center">
        <p className="text-[12px]">{num}</p>
        <Heading as="h1" className="mt-4 text-[clamp(44px,9vw,128px)]">{title}</Heading>
        {desc && <p className="mx-auto mt-8 max-w-[480px] text-[13px] leading-[1.9]">{desc}</p>}
      </div>
    </section>
  );
}
