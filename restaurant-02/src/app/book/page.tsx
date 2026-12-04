import type { Metadata } from "next";
import { site } from "@/site";
import PageHeader from "@/components/PageHeader";
import { BookingForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Book a table" };

export default function BookPage() {
  return (
    <>
      <PageHeader eyebrow="Your table is waiting" title="Make it a date." desc="Choose a day and time and we'll confirm by email." />
      <section className="bg-sand px-6 pb-24 sm:px-10">
        <div className="mx-auto max-w-[640px]">
          <BookingForm />
          <p className="mt-4 text-center text-[11px] text-ink/50">For groups of 8 or more, call us at {site.phone}.</p>
        </div>
      </section>
    </>
  );
}
