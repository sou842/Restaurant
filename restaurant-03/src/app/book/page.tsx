import type { Metadata } from "next";
import { I } from "@/lib";
import { site } from "@/site";
import PageHero from "@/components/PageHero";
import { BookingForm } from "@/components/Forms";
import { Inline } from "@/components/ui";

export const metadata: Metadata = { title: "Book a table" };

export default function BookPage() {
  return (
    <>
      <PageHero num="04" title={<>Book <Inline id={I.salad} /> a table</>} desc="Choose a day and time and we will confirm by email." />
      <section className="bg-mint px-6 py-20 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[680px]">
          <BookingForm />
          <p className="mt-5 text-center text-[11px] text-ink/60">For groups of 9 or more, call us at {site.phone}.</p>
        </div>
      </section>
    </>
  );
}
