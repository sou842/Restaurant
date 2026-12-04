import Image from "next/image";
import { Award, Coffee, Smile, UtensilsCrossed } from "lucide-react";
import { img, menuItems } from "@/lib";

const tabs = ["Started", "Drinks", "Main Course", "Dessert"];
const stats = [
  [UtensilsCrossed, "50", "Food Varieties"],
  [Award, "7", "Awards"],
  [Smile, "125K", "Happy Customer"],
  [Coffee, "3", "Brunch"],
] as const;

export default function MenuSection() {
  return (
    <section className="mx-auto max-w-[1200px] pb-24">
      <h2 className="text-center font-serif text-[54px] leading-none">Our Menu</h2>
      <div className="mt-6 flex justify-center gap-8 text-[12px]">
        {tabs.map((t, i) => (
          <span key={t} className={i === 0 ? "border-b-2 border-brand pb-2 text-brand" : "pb-2 text-ink/70"}>{t}</span>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid grid-cols-1 gap-x-14 rounded-xl bg-navy px-8 py-6 text-white sm:grid-cols-2">
          {menuItems.map(([n, d, p]) => (
            <div key={n} className="border-b border-white/5 py-4">
              <div className="flex justify-between text-[14px] font-medium"><span>{n}</span><span>{p}</span></div>
              <p className="mt-2 text-[12px] text-white/40">{d}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-4">
          <div className="relative min-h-[190px] overflow-hidden rounded-xl bg-brand">
            <div className="absolute inset-x-3 top-3 h-[110px] overflow-hidden rounded-lg">
              <Image src={img("1556910103-1c02745aae4d", 500)} alt="Chef" fill sizes="300px" className="object-cover" />
            </div>
            <div className="absolute bottom-3 left-4 text-white">
              <p className="text-[11px] opacity-80">Meal Masters</p>
              <p className="text-[26px] font-medium leading-tight">30%</p>
            </div>
          </div>
          <div className="relative min-h-[120px] overflow-hidden rounded-xl">
            <Image src={img("1559339352-11d035aa65de", 500)} alt="Chef plating sauce" fill sizes="300px" className="object-cover" />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([Icon, n, l]) => (
          <div key={l} className="flex h-[100px] flex-col items-center justify-center rounded-xl bg-navy text-white">
            <span className="text-[30px] font-medium leading-none">{n}</span>
            <span className="mt-2 flex items-center gap-1.5 text-[11px] text-white/50"><Icon size={12} />{l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
