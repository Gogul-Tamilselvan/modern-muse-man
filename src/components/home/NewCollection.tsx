import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const tabs = ["All", "Shoes", "T-Shirts", "Hoodies", "Bags", "Watches", "Sunglasses"] as const;

export function NewCollection() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <Tabs defaultValue="All">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Drop 04 · This Week</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95]">New Collection</h2>
          </div>
          <TabsList className="rounded-full bg-secondary/70 h-auto p-1 flex flex-wrap gap-1 w-full md:w-auto">
            {tabs.map((t) => (
              <TabsTrigger key={t} value={t} className="rounded-full px-4 h-9 data-[state=active]:bg-foreground data-[state=active]:text-background">
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {tabs.map((t) => (
          <TabsContent key={t} value={t} className="mt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-7">
              {(t === "All" ? products : products.filter((p) => p.category === t)).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </TabsContent>
        ))}
        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" className="rounded-full h-11 px-6">
            <Link to="/shop">View all products</Link>
          </Button>
        </div>
      </Tabs>
    </section>
  );
}
