import { I } from "@/lib";
import { CircleButton, Heading, Plate } from "./ui";

export default function Explore() {
  return (
    <section id="explore" className="bg-white px-6 py-24 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1100px] text-center">
        <Heading className="text-[clamp(38px,5.5vw,76px)]">Explore real taste</Heading>
        <p className="mx-auto mt-4 max-w-[520px] text-[10px] leading-relaxed">We offer a variety of homemade pastries and sweets, including the almond-topped semolina cakes called harissa and the indulgent kunafe topped with pistachios.</p>

        <div className="mt-14 grid items-end gap-12 text-left md:grid-cols-[1fr_1.6fr_1fr]">
          <div className="mx-auto w-[190px]">
            <Plate id={I.bowlA} accent="tan" offset="tl" />
            <p className="mt-5 text-[10px] font-medium">Hearty breakfast ↘</p>
            <p className="mt-1 text-[9px] text-ink/60">Which includes dishes like fatteh hummus loaded with almonds</p>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            <Plate id={I.bowlB} accent="leaf" offset="tl" w={1000} />
            <CircleButton href="/breakfast" className="absolute -bottom-2 right-2 size-[62px] text-[9px]">View<br />Next</CircleButton>
          </div>
          <div className="mx-auto w-[190px]">
            <Plate id={I.pasta} accent="amber" offset="tl" />
            <p className="mt-5 text-[10px] font-medium">For vegetarian ↘</p>
            <p className="mt-1 text-[9px] text-ink/60">You&apos;ll find something to love on our breakfast menu.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
