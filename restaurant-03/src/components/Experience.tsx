import Image from "next/image";
import Link from "next/link";
import { I, img } from "@/lib";
import { Heading, Inline, Plate } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="bg-white px-6 py-24 sm:px-10 lg:px-14">
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Heading className="text-[clamp(40px,6.2vw,84px)]">Experience of<br />real recipes<br />taste <Inline id={I.steak} /></Heading>
          <div className="mt-10 border-t border-ink/70 pt-5">
            <div className="flex items-center gap-4">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-tan p-1">
                <Image src={img(I.rice, 200)} alt="" fill sizes="56px" className="rounded-full object-cover" />
              </span>
              <p className="flex-1 text-[12px] leading-relaxed">But our menu doesn&apos;t stop at breakfast. We also offer a wide range of kebab plates.</p>
              <Link href="/menu" className="text-[11px] underline underline-offset-4">VIEW ALL</Link>
            </div>
          </div>
        </div>
        <Plate id={I.shrimp} accent="tan" offset="tr" className="mx-auto w-full max-w-[460px]" w={1000} />
      </div>
    </section>
  );
}
