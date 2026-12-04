"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { menuLinks, navLeft, navRight, site } from "@/site";

export default function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => { const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);

  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-5 sm:px-10 lg:px-14">
        <nav className="hidden items-start gap-10 text-[11px] leading-snug lg:flex">
          {navLeft.map((l, i) => <Link key={l.href} href={l.href} className={`hover:opacity-60 ${i === 0 ? "max-w-[170px]" : ""}`}>{l.label}</Link>)}
        </nav>
        <Link href="/" onClick={() => setOpen(false)} className="relative z-[60] col-start-1 font-serif text-[30px] lowercase lg:col-start-2">{name}</Link>
        <div className="relative z-[60] col-start-3 flex items-center justify-end gap-8 text-[11px]">
          <nav className="hidden gap-8 lg:flex">{navRight.map((l) => <Link key={l.href} href={l.href} className={pathname === l.href ? "underline underline-offset-4" : "hover:opacity-60"}>{l.label}</Link>)}</nav>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-2">
            manu {open ? <X size={16} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[55] overflow-y-auto bg-paper px-6 pb-10 pt-24 sm:px-10 lg:px-14">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.5fr_1fr]">
            <ul>
              {menuLinks.map((l, i) => (
                <li key={l.href} className="border-b border-ink/15">
                  <Link href={l.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-5 py-3 font-serif text-[clamp(32px,5.5vw,68px)] uppercase leading-none transition hover:pl-3">
                    <span className="font-sans text-[11px] normal-case text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                    <span className={pathname === l.href ? "text-amber" : ""}>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-8 text-[12px] leading-relaxed lg:pt-4">
              <Link href="/book" onClick={() => setOpen(false)} className="inline-grid size-[96px] place-items-center rounded-full bg-ink text-center text-[11px] text-white transition hover:scale-105">Book a<br />table</Link>
              <div><p className="text-ink/50">Visit</p><p>{site.address[0]}<br />{site.address[1]}</p></div>
              <div><p className="text-ink/50">Opening hours</p>{site.hours.map((h) => <p key={h.days}>{h.days} · {h.time}</p>)}</div>
              <div><p className="text-ink/50">Say hello</p><p>{site.phone}<br />{site.email}</p></div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
