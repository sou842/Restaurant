import Hero from "@/components/Hero";
import Story from "@/components/Story";
import MenuSection from "@/components/MenuSection";
import Values from "@/components/Values";
import Experiences from "@/components/Experiences";
import Reviews from "@/components/Reviews";
import Journal from "@/components/Journal";
import Visit from "@/components/Visit";
import { I, img } from "@/lib";
import { site } from "@/site";

export default function Home() {
  return (
    <div className="min-h-screen bg-cover bg-fixed bg-center px-3 pb-6 pt-24 sm:px-6" style={{ backgroundImage: `url(${img(I.bg, 2000)})` }}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 select-none overflow-hidden text-center font-serif text-[180px] leading-[0.8] text-white/40 sm:text-[260px]">
        {site.name.toLowerCase()}
      </div>
      <main className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px]">
        <Hero /><Story /><MenuSection /><Values /><Experiences /><Reviews /><Journal /><Visit />
      </main>
    </div>
  );
}
