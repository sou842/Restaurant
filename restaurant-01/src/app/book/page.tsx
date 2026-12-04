import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { Input, Select, SubmitBtn, Textarea } from "@/components/Field";
import { img } from "@/lib";

export const metadata = { title: "Book a Table" };

export default function BookPage() {
  return (
    <div className="bg-cream px-5 pb-24">
      <PageHeader eyebrow="Reservation" title="Book a Table" crumb="Book a Table" />
      <div className="mx-auto grid max-w-[1200px] items-stretch gap-6 lg:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden rounded-xl">
          <Image src={img("1559339352-11d035aa65de", 900)} alt="Dining room" fill sizes="600px" className="object-cover" />
        </div>
        <form className="space-y-4 rounded-xl bg-white p-8 shadow-[0_2px_14px_rgba(0,0,0,0.06)]">
          <div className="grid gap-4 sm:grid-cols-2"><Input placeholder="Your name" /><Input type="tel" placeholder="Phone number" /></div>
          <div className="grid gap-4 sm:grid-cols-2"><Input type="date" /><Input type="time" /></div>
          <Select defaultValue="2">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}</Select>
          <Textarea rows={4} placeholder="Special requests" />
          <SubmitBtn>Reserve Now</SubmitBtn>
        </form>
      </div>
    </div>
  );
}
