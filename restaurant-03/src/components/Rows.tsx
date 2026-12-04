import { ArrowUpRight } from "lucide-react";

export default function Rows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="mx-auto max-w-[1300px] border-t border-ink/70">
      {items.map((r, i) => (
        <li key={r.title} className="group grid items-center gap-3 border-b border-ink/70 py-8 transition hover:bg-mint/60 md:grid-cols-[70px_1fr_1.3fr_40px] md:gap-8 md:px-4">
          <span className="text-[12px]">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-serif text-[clamp(28px,3.4vw,46px)] uppercase leading-none">{r.title}</h3>
          <p className="max-w-[440px] text-[12px] leading-[1.9] text-ink/75">{r.text}</p>
          <ArrowUpRight className="hidden transition group-hover:rotate-45 md:block" size={18} />
        </li>
      ))}
    </ol>
  );
}
