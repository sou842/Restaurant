import Link from "next/link";
import { AtSign, Camera, Globe, Link2, MapPin, Mail, Phone } from "lucide-react";
import { site } from "@/site";
import { getSiteName } from "@/siteName";
import Logo from "./Logo";

const quick = [["Home", "/"], ["Our story", "/about"], ["Menu", "/menu"], ["Experiences", "/experiences"]];
const resource = [["Journal", "/journal"], ["Book a table", "/book"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]];

export default async function Footer() {
  const name = await getSiteName();
  return (
    <footer className="bg-forest-deep px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-[1100px] rounded-2xl bg-sand p-8 text-ink">
        <div className="grid gap-8 sm:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo name={name} />
            <p className="mt-3 text-[11px] text-ink/60">Good food. Good company.<br />Rooted in the season.</p>
            <div className="mt-4 flex gap-2">
              {[Globe, AtSign, Camera, Link2].map((Icon, k) => (
                <a key={k} href="#" aria-label="Social" className="grid size-8 place-items-center rounded-full bg-forest text-white"><Icon size={13} /></a>
              ))}
            </div>
          </div>
          <Col title="Quick links" links={quick} />
          <Col title="Resource" links={resource} />
          <div>
            <p className="font-serif text-[18px] text-forest/80">Say hello</p>
            <ul className="mt-3 space-y-2 text-[11px] text-ink/70">
              <li className="flex gap-2"><MapPin size={12} className="mt-0.5 shrink-0" /><span>{site.address[0]}<br />{site.address[1]}</span></li>
              <li className="flex gap-2"><Mail size={12} className="mt-0.5" />{site.email}</li>
              <li className="flex gap-2"><Phone size={12} className="mt-0.5" />{site.phone}</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-[10px] text-ink/50">© {new Date().getFullYear()} {name}. Rooted in the season.</p>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <p className="font-serif text-[18px] text-forest/80">{title}</p>
      <ul className="mt-3 space-y-2 text-[11px] text-ink/70">{links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-forest">{l}</Link></li>)}</ul>
    </div>
  );
}
