import Link from "next/link";
import { menuLinks, site } from "@/site";

export default function Footer({ name }: { name: string }) {
  return (
    <footer className="bg-ink px-6 pb-8 pt-16 text-white sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1300px]">
        <p className="font-serif text-[clamp(64px,14vw,200px)] lowercase leading-[0.9]">{name}</p>
        <div className="mt-12 grid gap-10 border-t border-white/20 pt-10 text-[12px] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-white/50">Explore</p>
            <ul className="mt-3 space-y-2">{menuLinks.slice(0, 4).map((l) => <li key={l.href}><Link href={l.href} className="hover:text-amber">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <p className="text-white/50">More</p>
            <ul className="mt-3 space-y-2">{[...menuLinks.slice(4), { label: "Book a table", href: "/book" }].map((l) => <li key={l.href}><Link href={l.href} className="hover:text-amber">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <p className="text-white/50">Visit</p>
            <p className="mt-3 leading-relaxed">{site.address[0]}<br />{site.address[1]}</p>
            <p className="mt-3">{site.phone}<br />{site.email}</p>
          </div>
          <div>
            <p className="text-white/50">Opening hours</p>
            <ul className="mt-3 space-y-2">{site.hours.map((h) => <li key={h.days}>{h.days}<br /><span className="text-white/60">{h.time}</span></li>)}</ul>
          </div>
        </div>
        <p className="mt-12 text-[10px] text-white/40">© {new Date().getFullYear()} {name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
