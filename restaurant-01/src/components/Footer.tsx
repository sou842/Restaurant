import Link from "next/link";
import { Clock, Mail, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { nav, site } from "@/site";
import { getSiteName } from "@/siteName";

export default async function Footer() {
  const name = await getSiteName();
  return (
    <footer className="bg-navy px-5 pb-8 pt-20 text-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <p className="flex items-center gap-2.5 font-serif text-[30px]">
            <span className="grid size-9 place-items-center rounded-full bg-brand"><UtensilsCrossed size={18} /></span>{name}
          </p>
          <p className="mt-5 max-w-[320px] text-[14px] leading-relaxed text-white/60">{site.description}</p>
        </div>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-white/50">Quick Links</p>
          <ul className="mt-5 space-y-3 text-[14px]">
            {nav.flatMap((n) => n.children ?? [n]).map((n) => (
              <li key={n.href}><Link href={n.href} className="text-white/80 hover:text-brand">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-white/50">Contact</p>
          <ul className="mt-5 space-y-3 text-[14px] text-white/80">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-brand" />{site.address}</li>
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-brand" />{site.phone}</li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-brand" />{site.email}</li>
            <li className="flex gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-brand" />{site.hours}</li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-[1200px] border-t border-white/10 pt-6 text-[12px] text-white/40">
        © {new Date().getFullYear()} {name}. All rights reserved.
      </p>
    </footer>
  );
}
