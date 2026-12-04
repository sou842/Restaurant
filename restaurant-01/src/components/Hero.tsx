import { site } from "@/site";
import Image from "next/image";
import { Search } from "lucide-react";
import { img } from "@/lib";

const Badge = ({ id }: { id: string }) => (
  <span className="relative mx-3 inline-block size-[52px] -translate-y-1.5 overflow-hidden rounded-full border-4 border-ink align-middle">
    <Image src={img(id, 120)} alt="" fill sizes="52px" className="object-cover" />
  </span>
);

export default function Hero() {
  return (
    <section className="mx-auto grid pt-14 max-w-[1200px] gap-10 md:grid-cols-[1.05fr_1fr]">
      <div className="pt-2">
        <span className="inline-block rounded border border-ink/60 px-4 py-2 text-[12px] font-medium uppercase">{site.tagline}</span>
        <h1 className="mt-6 font-serif text-[64px] leading-[1.1] lg:text-[86px]">
          Taste Flavors<Badge id="1546069901-ba9599a7e63c" /><br />
          From Global the<br />
          <Badge id="1569718212165-3a8278d5f624" />World
        </h1>
        <p className="mt-8 max-w-[440px] text-[15px] leading-relaxed text-ink/80">
          {site.description}
        </p>
        <form className="mt-10 flex h-[48px] w-full max-w-[420px] items-center rounded-md border border-ink/15 bg-white pl-4 pr-1.5">
          <input placeholder="What you want to grab today?" className="w-full bg-transparent text-[14px] outline-none placeholder:text-ink/45" />
          <button type="button" aria-label="Search" className="grid size-[36px] shrink-0 place-items-center rounded-md bg-brand text-white"><Search size={16} /></button>
        </form>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <Tile id="1414235077428-338989a2e8c0" h="h-[150px]" />
          <Tile id="1476224203421-9ac39bcb3327" h="h-[190px]" />
          <Tile id="1504754524776-8f4f37790ca0" h="h-[235px]" />
        </div>
        <div className="space-y-4">
          <Tile id="1569058242253-92a9c755a0ec" h="h-[240px]" />
          <Tile id="1585032226651-759b368d7246" h="h-[235px]" />
          <div className="text-right">
            <p className="text-[13px] font-medium text-brand">Since</p>
            <p className="font-serif text-[72px] leading-none text-ink/10">1956</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tile({ id, h }: { id: string; h: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-lg ${h}`}>
      <Image src={img(id, 700)} alt="" fill sizes="(min-width:768px) 290px, 50vw" className="object-cover" />
    </div>
  );
}
