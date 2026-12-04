import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Input, SubmitBtn, Textarea } from "@/components/Field";
import { site } from "@/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const info = [[MapPin, "Address", site.address], [Phone, "Phone", site.phone], [Mail, "Email", site.email], [Clock, "Opening Hours", site.hours]] as const;
  return (
    <div className="bg-cream px-5 pb-24">
      <PageHeader eyebrow="Get In Touch" title="Contact Us" crumb="Contact" />
      <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {info.map(([Icon, t, v]) => (
            <div key={t} className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.06)]">
              <span className="grid size-10 shrink-0 place-items-center rounded bg-brand/15 text-brand"><Icon size={18} /></span>
              <div><p className="text-[15px] font-medium">{t}</p><p className="mt-1 text-[13px] text-ink/60">{v}</p></div>
            </div>
          ))}
        </div>
        <form className="space-y-4 rounded-xl bg-white p-8 shadow-[0_2px_14px_rgba(0,0,0,0.06)]">
          <h2 className="font-serif text-[36px] leading-none">Send a Message</h2>
          <div className="grid gap-4 sm:grid-cols-2"><Input placeholder="Your name" /><Input type="email" placeholder="Your email" /></div>
          <Input placeholder="Subject" />
          <Textarea rows={6} placeholder="Your message" />
          <SubmitBtn>Send Message</SubmitBtn>
        </form>
      </div>
    </div>
  );
}
