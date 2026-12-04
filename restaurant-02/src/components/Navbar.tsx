"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UtensilsCrossed, X } from "lucide-react";
import { navLinks } from "@/site";
import Logo from "./Logo";

export default function Navbar({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 bg-sand/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
        <Logo name={name} />
        <nav className="hidden gap-6 text-[12px] lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={active(l.href) ? "font-medium text-forest underline underline-offset-8" : "hover:text-forest/60"}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/book" className="hidden items-center gap-2 rounded-full bg-forest py-1.5 pl-4 pr-1.5 text-[12px] text-white sm:flex">
            Book a table <span className="grid size-6 place-items-center rounded-full bg-white text-forest"><UtensilsCrossed size={11} /></span>
          </Link>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="grid size-9 place-items-center rounded-full bg-forest text-white lg:hidden">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink/10 bg-sand px-6 pb-4 pt-2 text-[14px] lg:hidden">
          {[...navLinks, { label: "Book a table", href: "/book" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`py-2 ${active(l.href) ? "font-medium text-forest" : ""}`}>{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
