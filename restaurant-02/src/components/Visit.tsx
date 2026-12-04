import { AtSign, Camera, Globe, Link2, MapPin, Phone, Mail } from "lucide-react";
import { I, img } from "@/lib";
import { site } from "@/site";
import { Logo } from "./Hero";

const field = "mt-1.5 flex h-10 w-full items-center justify-between rounded-md border border-ink/15 bg-white px-3 text-[11px] text-ink/60 outline-none";

export default function Visit() {
  return (
    <section id="visit" className="rounded-b-[28px] bg-cover bg-center px-6 pb-8 pt-24 text-white sm:px-10"
      style={{ backgroundImage: `linear-gradient(rgba(10,20,16,.55), rgba(10,20,16,.75)), url(${img(I.night, 1600)})` }}>
      <div className="mx-auto grid max-w-[1100px] items-end gap-10 pt-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-[11px] text-white/70">[[ Close to the source ]]</p>
          <h2 className="mt-4 font-serif text-[52px] leading-[1.05] sm:text-[64px]">Your table is waiting.</h2>
          <p className="mt-4 max-w-[360px] text-[12px] text-white/75">Bring your favorite people. We&apos;ll bring something delicious. Join us in the heart of the city.</p>
        </div>
        <form className="rounded-xl bg-white p-5 text-ink shadow-xl">
          <p className="text-center font-serif text-[20px]">Make it a date.</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-[10px] font-medium">Date<input type="date" className={field} /></label>
            <label className="text-[10px] font-medium">Guests
              <select className={field} defaultValue="2">{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Person" : "People"}</option>)}</select>
            </label>
          </div>
          <label className="mt-3 block text-[10px] font-medium">Service Needed
            <select className={field} defaultValue=""><option value="" disabled>Select a service…</option><option>Dinner</option><option>Lunch</option><option>Private dining</option></select>
          </label>
          <button type="button" className="mt-4 h-10 w-full rounded-md bg-sun text-[12px] font-semibold text-ink hover:brightness-95">Find a table</button>
          <p className="mt-3 text-center text-[9px] text-ink/50">For groups of 8 or more, call us at {site.phone}.</p>
        </form>
      </div>

      <footer className="mx-auto mt-24 max-w-[1100px] rounded-2xl bg-sand p-8 text-ink">
        <div className="grid gap-8 sm:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo />
            <p className="mt-3 text-[11px] text-ink/60">Good food. Good company.<br />Rooted in the season.</p>
            <div className="mt-4 flex gap-2">
              {[Globe, AtSign, Camera, Link2].map((Icon, k) => (
                <a key={k} href="#" aria-label="Social" className="grid size-8 place-items-center rounded-full bg-forest text-white"><Icon size={13} /></a>
              ))}
            </div>
          </div>
          <FooterCol title="Quick links" links={["Home", "Our story", "Menu", "Experiences"]} />
          <FooterCol title="Resource" links={["Blog", "Gallery", "Privacy Policy", "Terms & Conditions"]} />
          <div>
            <p className="font-serif text-[18px] text-forest/80">Say hello</p>
            <ul className="mt-3 space-y-2 text-[11px] text-ink/70">
              <li className="flex gap-2"><MapPin size={12} className="mt-0.5 shrink-0" /><span>{site.address[0]}<br />{site.address[1]}</span></li>
              <li className="flex gap-2"><Mail size={12} className="mt-0.5" />{site.email}</li>
              <li className="flex gap-2"><Phone size={12} className="mt-0.5" />{site.phone}</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-[10px] text-ink/50">© {new Date().getFullYear()} {site.name}. Rooted in the season.</p>
      </footer>
    </section>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="font-serif text-[18px] text-forest/80">{title}</p>
      <ul className="mt-3 space-y-2 text-[11px] text-ink/70">{links.map((l) => <li key={l}><a href="#" className="hover:text-forest">{l}</a></li>)}</ul>
    </div>
  );
}
