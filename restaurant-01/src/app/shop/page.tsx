import PageHeader from "@/components/PageHeader";
import { DishCard } from "@/components/PopularDishes";
import { dishes } from "@/lib";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  const all = [...dishes, ...dishes.map((d) => ({ ...d, liked: false, dark: false }))];
  return (
    <div className="bg-cream px-5 pb-24">
      <PageHeader eyebrow="Order Online" title="Our Shop" crumb="Shop" />
      <div className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {all.map((d, i) => <DishCard key={i} d={d} />)}
      </div>
    </div>
  );
}
