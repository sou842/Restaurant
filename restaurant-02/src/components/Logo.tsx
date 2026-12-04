import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Logo({ name, light }: { name: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 font-serif text-[28px] ${light ? "text-white" : "text-forest"}`}>
      <Leaf size={18} /> {name.toLowerCase()}.
    </Link>
  );
}
