"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const field = "mt-2 h-12 w-full rounded-full border border-ink/50 bg-transparent px-5 text-[13px] outline-none focus:border-leaf";
const label = "block text-[11px]";
const btn = "mt-6 h-12 w-full rounded-full bg-ink text-[11px] uppercase text-white transition hover:bg-leaf";

function Done({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div className="rounded-[32px] bg-white p-10 text-center">
      <CheckCircle2 className="mx-auto text-leaf" size={36} />
      <h3 className="mt-4 font-serif text-[32px] uppercase">{title}</h3>
      <p className="mt-2 text-[13px] text-ink/65">{text}</p>
      <button onClick={onReset} className="mt-6 text-[12px] underline">Send another</button>
    </div>
  );
}

export function BookingForm() {
  const [done, setDone] = useState<string | null>(null);
  if (done) return <Done title="Request received" text={`Thank you, ${done}. We'll confirm your table by email shortly.`} onReset={() => setDone(null)} />;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(String(new FormData(e.currentTarget).get("name"))); }} className="rounded-[32px] bg-white p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>Full name<input name="name" required className={field} /></label>
        <label className={label}>Email<input name="email" type="email" required className={field} /></label>
        <label className={label}>Phone<input name="phone" type="tel" className={field} /></label>
        <label className={label}>Guests
          <select name="guests" defaultValue="2" className={field}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>)}</select>
        </label>
        <label className={label}>Date<input name="date" type="date" required className={field} /></label>
        <label className={label}>Time
          <select name="time" defaultValue="19:00" className={field}>{["08:00", "09:00", "10:00", "12:00", "13:00", "18:00", "19:00", "20:00", "21:00"].map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <label className={`${label} mt-5`}>Occasion or dietary needs<textarea name="notes" rows={4} className={`${field} h-auto rounded-3xl py-3`} /></label>
      <button className={btn}>Request a table</button>
    </form>
  );
}

export function ContactForm() {
  const [done, setDone] = useState<string | null>(null);
  if (done) return <Done title="Message sent" text={`Thanks ${done}, we'll get back to you within a day.`} onReset={() => setDone(null)} />;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(String(new FormData(e.currentTarget).get("name"))); }} className="rounded-[32px] bg-white p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>Name<input name="name" required className={field} /></label>
        <label className={label}>Email<input name="email" type="email" required className={field} /></label>
      </div>
      <label className={`${label} mt-5`}>Subject<input name="subject" className={field} /></label>
      <label className={`${label} mt-5`}>Message<textarea name="message" rows={6} required className={`${field} h-auto rounded-3xl py-3`} /></label>
      <button className={btn}>Send message</button>
    </form>
  );
}
