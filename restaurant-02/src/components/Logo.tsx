import Link from "next/link";
import { Leaf } from "lucide-react";
import { site } from "@/site";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 font-serif text-[28px] ${light ? "text-white" : "text-forest"}`}>
      <Leaf size={18} /> {site.name.toLowerCase()}.
    </Link>
  );
}
