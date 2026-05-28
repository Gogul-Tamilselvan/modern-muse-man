import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished } = useStore();
  const wished = isWished(product.id);

  return (
    <div className="group relative">
      <div className="relative overflow-hidden rounded-3xl bg-secondary/60 aspect-[4/5] hover-zoom">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Link>

        {product.badge && (
          <Badge
            variant="secondary"
            className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] tracking-[0.15em] uppercase ${
              product.badge === "SALE" ? "bg-foreground text-background" : "bg-background/90"
            }`}
          >
            {product.badge}
          </Badge>
        )}

        <button
          onClick={() => {
            toggleWishlist(product.id);
            toast(wished ? "Removed from wishlist" : "Added to wishlist");
          }}
          aria-label="Wishlist"
          className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/90 backdrop-blur hover:bg-background transition-colors"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-foreground text-foreground" : ""}`} />
        </button>

        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 max-sm:opacity-100 max-sm:translate-y-0">
          <Button
            onClick={() => { addToCart(product); toast.success(`${product.name} added to bag`); }}
            className="flex-1 rounded-full bg-foreground text-background hover:bg-foreground/90"
            size="sm"
          >
            <ShoppingBag className="h-4 w-4" /> Add to bag
          </Button>
          <Button asChild size="sm" variant="secondary" className="rounded-full bg-background/90 backdrop-blur hover:bg-background">
            <Link to="/product/$slug" params={{ slug: product.slug }} aria-label="Quick view">
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
            <h3 className="text-[15px] font-medium leading-tight hover:underline underline-offset-4">{product.name}</h3>
          </Link>
          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-foreground text-foreground" /> {product.rating}
            <span>·</span>
            <span>{product.category}</span>
          </div>
        </div>
        <div className="text-right whitespace-nowrap">
          <p className="text-[15px] font-medium">₹{product.price.toLocaleString('en-IN')}</p>
          {product.compareAt && (
            <p className="text-xs text-muted-foreground line-through">₹{product.compareAt.toLocaleString('en-IN')}</p>
          )}
        </div>
      </div>

      <div className="mt-2 flex gap-1.5">
        {product.colors.map((c) => (
          <span key={c.name} title={c.name} className="h-3 w-3 rounded-full border border-border" style={{ background: c.hex }} />
        ))}
      </div>
    </div>
  );
}
