import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingBag, Star, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.product.name} — Maisön` },
      { name: "description", content: loaderData.product.description },
      { property: "og:title", content: `${loaderData.product.name} — Maisön` },
      { property: "og:description", content: loaderData.product.description },
      { property: "og:image", content: loaderData.product.image },
    ] : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="pt-40 text-center container-px">
      <h1 className="font-display text-4xl">Product not found</h1>
      <Link to="/shop" className="mt-4 inline-block underline">Back to shop</Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, toggleWishlist, isWished } = useStore();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);

  return (
    <section className="container-px mx-auto max-w-7xl pt-28 md:pt-36">
      <div className="grid md:grid-cols-2 gap-6 md:gap-10">
        <div className="relative overflow-hidden rounded-3xl bg-secondary/60 aspect-[4/5]">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          {product.badge && (
            <Badge variant="secondary" className="absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] tracking-[0.15em] uppercase bg-foreground text-background">
              {product.badge}
            </Badge>
          )}
        </div>
        <div className="py-2">
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95]">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex"><Star className="h-4 w-4 fill-foreground text-foreground" /></div>
            <span className="text-sm text-muted-foreground">{product.rating} · 1.2k reviews</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl">₹{product.price.toLocaleString('en-IN')}</span>
            {product.compareAt && <span className="text-muted-foreground line-through">₹{product.compareAt.toLocaleString('en-IN')}</span>}
          </div>
          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">Color · {color}</p>
            <div className="flex gap-2">
              {product.colors.map((c: { name: string; hex: string }) => (
                <button key={c.name} onClick={() => setColor(c.name)} title={c.name}
                  className={`h-9 w-9 rounded-full border-2 transition ${color === c.name ? "border-foreground" : "border-border"}`}
                  style={{ background: c.hex }} />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s: string) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`min-w-11 h-11 px-4 rounded-full border text-sm transition ${size === s ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-2">
            <Button onClick={() => { addToCart(product, size); toast.success(`${product.name} added to bag`); }}
              className="flex-1 rounded-full bg-foreground text-background h-12">
              <ShoppingBag className="h-4 w-4" /> Add to bag
            </Button>
            <Button variant="outline" onClick={() => toggleWishlist(product.id)} className="rounded-full h-12 w-12 p-0">
              <Heart className={`h-4 w-4 ${isWished(product.id) ? "fill-foreground" : ""}`} />
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 rounded-2xl border border-border p-3"><Truck className="h-4 w-4 shrink-0" /> Free shipping</div>
            <div className="flex items-center gap-2 rounded-2xl border border-border p-3"><RotateCcw className="h-4 w-4 shrink-0" /> 30-day returns</div>
            <div className="flex items-center gap-2 rounded-2xl border border-border p-3"><ShieldCheck className="h-4 w-4 shrink-0" /> Secure checkout</div>
          </div>
        </div>
      </div>
    </section>
  );
}
