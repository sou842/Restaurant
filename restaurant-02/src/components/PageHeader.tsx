import { Eyebrow } from "./ui";

export default function PageHeader({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc?: string }) {
  return (
    <section className="bg-sand px-6 pb-12 pt-16 text-center sm:px-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 font-serif text-[52px] leading-[1.05] text-forest sm:text-[68px]">{title}</h1>
      {desc && <p className="mx-auto mt-4 max-w-[480px] text-[13px] leading-relaxed text-ink/60">{desc}</p>}
    </section>
  );
}
