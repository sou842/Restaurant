import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ eyebrow, title, crumb }: { eyebrow: string; title: string; crumb: string }) {
  return (
    <section className="mx-auto max-w-[1200px] pt-14 pb-14 text-center">
      <p className="text-[12px] font-medium uppercase">{eyebrow}</p>
      <h1 className="mt-3 font-serif text-[64px] leading-none lg:text-[80px]">{title}</h1>
      <p className="mt-6 flex items-center justify-center gap-2 text-[13px] text-ink/60">
        <Link href="/" className="hover:text-brand">Home</Link><ChevronRight size={13} /><span className="text-brand">{crumb}</span>
      </p>
    </section>
  );
}
