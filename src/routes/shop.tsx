import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products, type Product } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/shop")({
  component: Shop,
  head: () => ({
    meta: [
      { title: "Shop — Maisön" },
      { name: "description", content: "Shop the full Maisön collection: sneakers, jackets, hoodies, tees and accessories." },
      { property: "og:title", content: "Shop — Maisön" },
      { property: "og:description", content: "Editorial menswear. Limited drops, lifetime pieces." },
    ],
  }),
});

const cats = ["All","Shoes","T-Shirts","Hoodies","Jackets","Pants","Caps","Sunglasses","Bags","Watches"] as const;

function Shop() {
  const [cat, setCat] = useState<typeof cats[number]>("All");
  const [sort, setSort] = useState<"new"|"low"|"high">("new");
  const filtered = (cat === "All" ? products : products.filter((p) => p.category === cat))
    .slice()
    .sort((a: Product, b: Product) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0);

  return (
    <section className="container-px mx-auto max-w-7xl pt-32 md:pt-40">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">All collections</p>
          <h1 className="mt-2 font-display text-5xl md:text-6xl leading-[0.95]">Shop the house.</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["new","low","high"] as const).map((s) => (
            <Button key={s} variant={sort === s ? "default" : "outline"} className="rounded-full" onClick={() => setSort(s)}>
              {s === "new" ? "Newest" : s === "low" ? "Price ↑" : "Price ↓"}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {cats.map((c) => (
          <Button key={c} variant={cat === c ? "default" : "outline"} className="rounded-full" onClick={() => setCat(c)}>
            {c}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
        {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
