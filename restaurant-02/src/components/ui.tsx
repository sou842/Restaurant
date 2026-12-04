import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { img } from "@/lib";

export const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-[11px] ${light ? "text-white/70" : "text-ink/60"}`}>[[ {children} ]]</p>
);

export const Photo = ({ id, alt = "", className = "", w = 900 }: { id: string; alt?: string; className?: string; w?: number }) => (
  <div className={`relative overflow-hidden bg-sage ${className}`}>
    <Image src={img(id, w)} alt={alt} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
  </div>
);

export const PillButton = ({ children, href = "#", tone = "dark" }: { children: React.ReactNode; href?: string; tone?: "dark" | "light" }) => (
  <Link href={href} className={`inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[13px] font-medium transition hover:opacity-90 ${tone === "dark" ? "bg-forest text-white" : "bg-white text-forest"}`}>
    {children}
    <span className={`grid size-8 place-items-center rounded-full ${tone === "dark" ? "bg-white text-forest" : "bg-forest text-white"}`}><ArrowRight size={14} /></span>
  </Link>
);

export const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-serif text-[48px] leading-[1.05] sm:text-[60px] ${className}`}>{children}</h2>
);
