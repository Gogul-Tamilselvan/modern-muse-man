import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/sale")({
  component: Sale,
  head: () => ({
    meta: [
      { title: "Sale — up to 50% off — Maisön" },
      { name: "description", content: "End of season sale. Up to 50% off selected sneakers, jackets and essentials." },
      { property: "og:title", content: "Maisön Sale — up to 50% off" },
      { property: "og:description", content: "Limited time. End of season favourites, marked down." },
    ],
  }),
});

function Sale() {
  const onSale = products.filter((p) => p.compareAt);
  return (
    <section className="container-px mx-auto max-w-7xl pt-28 md:pt-36">
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-10 md:p-16 bg-foreground text-background">
        <p className="text-xs tracking-[0.22em] uppercase opacity-70">End of season</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl leading-[0.95]">Up to 50% off.</h1>
        <p className="mt-4 max-w-md opacity-80">A short list of pieces we're letting go of to make space for the next drop.</p>
        <Button asChild variant="secondary" className="mt-7 rounded-full h-11 px-5">
          <Link to="/shop">Browse the sale</Link>
        </Button>
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-background/5 blur-3xl" />
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
        {onSale.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
