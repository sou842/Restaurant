import Hero from "@/components/Hero";
import Story from "@/components/Story";
import MenuSection from "@/components/MenuSection";
import Values from "@/components/Values";
import Experiences from "@/components/Experiences";
import Reviews from "@/components/Reviews";
import Journal from "@/components/Journal";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1400px] overflow-hidden">
      <Hero /><Story /><MenuSection /><Values /><Experiences /><Reviews /><Journal /><Visit />
    </div>
  );
}
