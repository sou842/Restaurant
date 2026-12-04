import Hero from "@/components/Hero";
import PopularDishes from "@/components/PopularDishes";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import Blog from "@/components/Blog";

export default function Home() {
  return (
    <>
      <div className="bg-cream px-5 pb-16"><Hero /><PopularDishes /></div>
      <div className="px-5"><About /></div>
      <div className="bg-cream px-5 pt-14"><MenuSection /></div>
      <div className="px-5 pt-14"><Blog /></div>
    </>
  );
}
