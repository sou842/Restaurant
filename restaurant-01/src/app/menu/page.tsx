import Image from "next/image";
import Link from "next/link";
import { Clock, Leaf, ShieldCheck, Truck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MenuExplorer from "@/components/MenuExplorer";
import { img } from "@/lib";

export const metadata = { title: "Menu" };

const perks = [
  [Leaf, "Fresh Ingredients", "Sourced daily"],
  [Clock, "Quick Service", "Ready in minutes"],
  [Truck, "Fast Delivery", "Hot to your door"],
  [ShieldCheck, "Hygienic Kitchen", "Clean & safe"],
] as const;

export default function MenuPage() {
  return (
    <>
      <div className="bg-cream px-5 pb-24">
        <PageHeader eyebrow="Our Food" title="Our Menu" crumb="Menu" />
        <MenuExplorer />
      </div>

      <section className="px-5 py-24">
        <div className="mx-auto grid max-w-[1200px] overflow-hidden rounded-2xl bg-navy text-white md:grid-cols-2">
          <div className="p-10 md:p-14">
            <p className="text-[12px] font-medium uppercase text-brand">Chef&apos;s Special</p>
            <h2 className="mt-4 font-serif text-[48px] leading-[1.1]">Get 30% off on your first order</h2>
            <p className="mt-5 max-w-[420px] text-[14px] leading-relaxed text-white/60">
              Fresh, handcrafted dishes prepared by our award-winning chefs. Book a table or order online today.
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/book" className="rounded-lg bg-brand px-6 py-3.5 text-[12px] font-semibold uppercase">Book a table</Link>
              <Link href="/shop" className="rounded-lg border border-white/30 px-6 py-3.5 text-[12px] font-semibold uppercase">Order online</Link>
            </div>
          </div>
          <div className="relative min-h-[300px]">
            <Image src={img("1556910103-1c02745aae4d", 900)} alt="Chef at work" fill sizes="600px" className="object-cover" />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-[1200px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(([Icon, t, s]) => (
            <div key={t} className="flex items-center gap-4 rounded-xl bg-cream p-5">
              <span className="grid size-11 place-items-center rounded bg-brand/15 text-brand"><Icon size={20} /></span>
              <div><p className="text-[15px] font-medium">{t}</p><p className="text-[12px] text-ink/50">{s}</p></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
