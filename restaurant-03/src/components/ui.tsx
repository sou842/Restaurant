import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/lib";

const accents = { amber: "bg-amber", leaf: "bg-leaf", tan: "bg-tan" } as const;

// Round plate photo with a coloured disc peeking out behind it (the crescent in the design).
export function Plate({ id, alt = "", accent = "amber", offset = "tl", className = "", w = 800, priority }: {
  id: string; alt?: string; accent?: keyof typeof accents; offset?: "tl" | "tr" | "bl" | "br" | "t"; className?: string; w?: number; priority?: boolean;
}) {
  const pos = { tl: "-translate-x-[9%] -translate-y-[9%]", tr: "translate-x-[9%] -translate-y-[9%]", bl: "-translate-x-[9%] translate-y-[9%]", br: "translate-x-[9%] translate-y-[9%]", t: "-translate-y-[10%]" }[offset];
  return (
    <div className={`group relative aspect-square ${className}`}>
      <div aria-hidden className={`absolute inset-0 rounded-full transition duration-500 group-hover:scale-[1.04] ${accents[accent]} ${pos} ${accent === "tan" ? "opacity-80" : ""}`} />
      <div className="absolute inset-0 overflow-hidden rounded-full bg-mint shadow-[0_18px_40px_rgba(0,0,0,0.14)]">
        <Image src={img(id, w)} alt={alt} fill priority={priority} sizes="(min-width:1024px) 480px, 70vw" className="object-cover transition duration-700 group-hover:scale-105" />
      </div>
    </div>
  );
}

export const Heading = ({ children, className = "", as: Tag = "h2" }: { children: React.ReactNode; className?: string; as?: "h1" | "h2" }) => (
  <Tag className={`font-serif font-normal uppercase leading-[0.95] tracking-tight ${className}`}>{children}</Tag>
);

export const CircleButton = ({ children, href = "#", className = "" }: { children: React.ReactNode; href?: string; className?: string }) => (
  <Link href={href} className={`grid shrink-0 place-items-center rounded-full bg-ink text-center text-[11px] leading-tight text-white transition hover:scale-105 hover:bg-leaf ${className}`}>{children}</Link>
);

export const ArrowLink = ({ children, href = "#" }: { children: React.ReactNode; href?: string }) => (
  <Link href={href} className="flex items-center justify-between border-b border-ink/70 py-3 text-[12px] transition hover:pl-1 hover:opacity-60">{children}<ArrowUpRight size={13} /></Link>
);

export const Inline = ({ id }: { id: string }) => (
  <span className="relative mx-[0.12em] inline-block size-[0.8em] translate-y-[0.06em] overflow-hidden rounded-full align-middle shadow-lg">
    <Image src={img(id, 200)} alt="" fill sizes="120px" className="object-cover" />
  </span>
);

export const Pill = ({ children, href }: { children: React.ReactNode; href: string }) => (
  <Link href={href} className="inline-flex h-11 items-center gap-3 rounded-full bg-ink px-6 text-[11px] uppercase text-white transition hover:bg-leaf">{children}<ArrowUpRight size={14} /></Link>
);
