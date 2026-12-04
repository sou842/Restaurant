import Link from "next/link";
import { ChevronDown, Phone, ShoppingCart, UtensilsCrossed } from "lucide-react";
import { nav, site } from "@/site";

export default function Navbar() {
  return (
    <header className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between rounded-xl bg-white px-8 shadow-[0_1px_10px_rgba(0,0,0,0.05)]">
      <Link href="/" className="flex items-center gap-2.5 font-serif text-[30px] text-brand">
        <span className="grid size-9 place-items-center rounded-full bg-brand text-white"><UtensilsCrossed size={18} /></span>
        {site.name}
      </Link>
      <nav className="hidden items-center gap-8 text-[14px] font-medium md:flex">
        {nav.map((l) => (
          <div key={l.label} className="group relative">
            <Link href={l.href} className="flex items-center gap-1 py-6 hover:text-brand">
              {l.label}{l.children && <ChevronDown size={14} />}
            </Link>
            {l.children && (
              <div className="invisible absolute left-0 top-full z-20 min-w-[160px] rounded-lg bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                {l.children.map((c) => (
                  <Link key={c.href} href={c.href} className="block px-4 py-2 hover:text-brand">{c.label}</Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      <div className="flex items-center gap-7">
        <a href={`tel:${site.phone}`} className="hidden items-center gap-2 text-[14px] font-medium lg:flex">
          <Phone size={16} className="text-brand" /> {site.phone}
        </a>
        <Link href="/shop" aria-label="Cart" className="relative"><ShoppingCart size={19} />
          <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-brand text-[9px] text-white">2</span>
        </Link>
        <Link href="/book" className="rounded-lg bg-brand px-5 py-3 text-[12px] font-semibold uppercase text-white hover:opacity-90">Book a table</Link>
      </div>
    </header>
  );
}
