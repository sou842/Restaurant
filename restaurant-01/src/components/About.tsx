import { site } from "@/site";
import Image from "next/image";
import { CalendarCheck, Clock, ShoppingBag, Sparkles } from "lucide-react";
import { img } from "@/lib";

const features = [
  [ShoppingBag, "Online Order", "Order online easily"],
  [CalendarCheck, "Pre-Booking", "Reserve your table"],
  [Clock, "24/7 Service", "Always available"],
  [Sparkles, "Hygienic Place", "Clean & safe"],
] as const;

export default function About() {
  return (
    <section className="mx-auto grid max-w-[1200px] items-center gap-14 py-24 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        <div className="relative row-span-2 min-h-[400px] overflow-hidden rounded-lg">
          <Image src={img("1577219491135-ce391730fb2c", 700)} alt="Chef plating" fill sizes="300px" className="object-cover" />
        </div>
        <div className="relative h-[190px] overflow-hidden rounded-lg">
          <Image src={img("1512621776951-a57141f2eefd", 500)} alt="Healthy bowl" fill sizes="300px" className="object-cover" />
        </div>
        <div className="relative h-[190px] overflow-hidden rounded-lg">
          <Image src={img("1567620905732-2d1ec7ab7445", 500)} alt="Pancakes" fill sizes="300px" className="object-cover" />
        </div>
      </div>
      <div>
        <p className="text-[12px] font-medium uppercase">About {site.tagline}</p>
        <h2 className="mt-4 font-serif text-[56px] leading-[1.1]">The Health Food<br />For Wealthy Mood</h2>
        <p className="mt-5 max-w-[470px] text-[14px] leading-relaxed text-ink/60">
          Elevating everyday meals into extraordinary experiences with a fusion of flavors, creativity, and a welcoming culinary symphony.
        </p>
        <div className="mt-7 grid max-w-[430px] grid-cols-2 gap-x-8 gap-y-5">
          {features.map(([Icon, t, s]) => (
            <div key={t} className="flex items-start gap-3">
              <span className="grid size-7 place-items-center rounded bg-brand/15 text-brand"><Icon size={14} /></span>
              <div>
                <p className="text-[13px] font-semibold leading-none">{t}</p>
                <p className="mt-1.5 text-[11px] text-ink/50">{s}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-8 rounded bg-ink px-5 py-3 text-[12px] font-medium text-white">Book Your Table</button>
      </div>
    </section>
  );
}
