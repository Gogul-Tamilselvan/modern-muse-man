import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const tabs = ["All", "Shoes", "T-Shirts", "Hoodies", "Pants", "Sunglasses"] as const;

export function NewCollection() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Drop 04 · This Week</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95]">New Collection</h2>
        </div>
        <Tabs defaultValue="All" className="md:max-w-fit">
          <TabsList className="rounded-full bg-secondary/70 h-11 p-1 flex-wrap">
            {tabs.map((t) => (
              <TabsTrigger key={t} value={t} className="rounded-full px-4 data-[state=active]:bg-foreground data-[state=active]:text-background">
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((t) => (
            <TabsContent key={t} value={t} className="mt-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
                {(t === "All" ? products : products.filter((p) => p.category === t)).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" className="rounded-full h-11 px-6">
          <Link to="/shop">View all products</Link>
        </Button>
      </div>
    </section>
  );
}
