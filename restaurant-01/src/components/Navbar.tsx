"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Phone, ShoppingCart, UtensilsCrossed, X } from "lucide-react";
import { nav, site } from "@/site";

export default function Navbar({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="relative mx-auto max-w-[1200px] rounded-xl bg-white shadow-[0_1px_10px_rgba(0,0,0,0.05)]">
      <div className="flex h-[64px] items-center justify-between gap-3 px-4 sm:px-6 md:h-[72px] lg:px-8">
        <Link href="/" onClick={close} className="flex shrink-0 items-center gap-2 whitespace-nowrap font-serif text-[24px] text-brand md:gap-2.5 md:text-[30px]">
          <span className="grid size-8 place-items-center rounded-full bg-brand text-white md:size-9"><UtensilsCrossed size={16} /></span>
          {name}
        </Link>
        <nav className="hidden items-center gap-5 text-[14px] font-medium md:flex lg:gap-8">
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
        <div className="flex items-center gap-4 lg:gap-7">
          <a href={`tel:${site.phone}`} className="hidden items-center gap-2 whitespace-nowrap text-[14px] font-medium xl:flex">
            <Phone size={16} className="text-brand" /> {site.phone}
          </a>
          <Link href="/shop" aria-label="Cart" className="relative"><ShoppingCart size={19} />
            <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-brand text-[9px] text-white">2</span>
          </Link>
          <Link href="/book" className="hidden whitespace-nowrap rounded-lg bg-brand px-4 py-3 text-[12px] font-semibold uppercase text-white hover:opacity-90 sm:block lg:px-5">Book a table</Link>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-9 place-items-center rounded-lg bg-brand text-white md:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl bg-white p-4 text-[15px] font-medium shadow-lg md:hidden">
          {nav.map((l) => (
            <div key={l.label}>
              {l.children ? (
                <>
                  <p className="px-2 py-2.5 text-ink/50">{l.label}</p>
                  {l.children.map((c) => (
                    <Link key={c.href} href={c.href} onClick={close} className="block py-2.5 pl-6 pr-2 hover:text-brand">{c.label}</Link>
                  ))}
                </>
              ) : (
                <Link href={l.href} onClick={close} className="block px-2 py-2.5 hover:text-brand">{l.label}</Link>
              )}
            </div>
          ))}
          <Link href="/book" onClick={close} className="mt-3 block rounded-lg bg-brand py-3 text-center text-[12px] font-semibold uppercase text-white sm:hidden">Book a table</Link>
        </nav>
      )}
    </header>
  );
}
