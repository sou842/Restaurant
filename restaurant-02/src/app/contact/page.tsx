import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { faqs } from "@/lib";
import { site } from "@/site";
import PageHeader from "@/components/PageHeader";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Say hello" title="We'd love to hear from you." desc="Questions, private events or just a kind word. Drop us a line." />
      <section className="bg-sand px-6 pb-20 sm:px-10">
        <div className="mx-auto grid max-w-[1000px] gap-8 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6 text-[13px]">
            <p className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-forest" /><span>{site.address[0]}<br />{site.address[1]}</span></p>
            <p className="flex gap-3"><Phone size={16} className="text-forest" />{site.phone}</p>
            <p className="flex gap-3"><Mail size={16} className="text-forest" />{site.email}</p>
            <div className="flex gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-forest" />
              <ul className="space-y-1">{site.hours.map((h) => <li key={h.days}><span className="font-medium">{h.days}</span><br /><span className="text-ink/60">{h.time}</span></li>)}</ul>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="bg-white px-6 py-20 sm:px-10">
        <h2 className="text-center font-serif text-[40px] text-forest">Good to know</h2>
        <div className="mx-auto mt-8 max-w-[700px] divide-y divide-ink/10">
          {faqs.map((f) => (
            <details key={f.q} className="py-4">
              <summary className="cursor-pointer text-[14px] font-medium">{f.q}</summary>
              <p className="mt-2 text-[12px] leading-relaxed text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
