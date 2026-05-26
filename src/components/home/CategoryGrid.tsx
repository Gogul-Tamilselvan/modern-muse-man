import { Link } from "@tanstack/react-router";
import shoes from "@/assets/cat-shoes.jpg";
import tee from "@/assets/cat-tshirt.jpg";
import hoodie from "@/assets/cat-hoodie.jpg";
import jacket from "@/assets/cat-jacket.jpg";
import watch from "@/assets/cat-watch.jpg";
import sun from "@/assets/cat-sunglasses.jpg";
import bag from "@/assets/cat-bag.jpg";
import acc from "@/assets/cat-acc.jpg";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const cats = [
  { name: "Shoes", img: shoes }, { name: "T-Shirts", img: tee },
  { name: "Hoodies", img: hoodie }, { name: "Jackets", img: jacket },
  { name: "Watches", img: watch }, { name: "Sunglasses", img: sun },
  { name: "Bags", img: bag }, { name: "Accessories", img: acc },
];

export function CategoryGrid() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
        <h2 className="font-display text-4xl md:text-5xl leading-[0.95] max-w-xl">
          Browse by <span className="italic font-normal text-muted-foreground">categories</span>
        </h2>
        <Tabs defaultValue="all">
          <TabsList className="rounded-full bg-secondary/70 h-11 p-1">
            <TabsTrigger value="all" className="rounded-full px-5 data-[state=active]:bg-foreground data-[state=active]:text-background">All</TabsTrigger>
            <TabsTrigger value="men" className="rounded-full px-5 data-[state=active]:bg-foreground data-[state=active]:text-background">Men</TabsTrigger>
            <TabsTrigger value="essentials" className="rounded-full px-5 data-[state=active]:bg-foreground data-[state=active]:text-background">Essentials</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
        {cats.map((c) => (
          <Link key={c.name} to="/shop" className="group relative overflow-hidden rounded-3xl bg-secondary/60 aspect-square hover-zoom">
            <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-x-3 bottom-3 glass rounded-full px-4 py-2 flex items-center justify-between">
              <span className="text-xs md:text-sm uppercase tracking-[0.15em]">{c.name}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
