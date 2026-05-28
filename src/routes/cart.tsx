import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { X, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: Cart,
  head: () => ({
    meta: [
      { title: "Bag — Maisön" },
      { name: "description", content: "Review your selection before checkout." },
    ],
  }),
});

function Cart() {
  const { cart, removeFromCart, cartTotal } = useStore();

  return (
    <section className="container-px mx-auto max-w-7xl pt-32 md:pt-40">
      <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Your selection</p>
      <h1 className="mt-2 font-display text-5xl md:text-6xl leading-[0.95]">Shopping bag.</h1>

      {cart.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-border p-12 text-center">
          <div className="mx-auto h-14 w-14 grid place-items-center rounded-full bg-secondary"><ShoppingBag className="h-6 w-6" /></div>
          <p className="mt-4 text-muted-foreground">Your bag is empty.</p>
          <Button asChild className="mt-6 rounded-full bg-foreground text-background"><Link to="/shop">Start shopping</Link></Button>
        </div>
      ) : (
        <div className="mt-10 grid lg:grid-cols-[1.6fr_1fr] gap-8">
          <ul className="space-y-4">
            {cart.map((item) => (
              <li key={item.product.id + item.size} className="flex gap-4 p-4 rounded-3xl border border-border bg-card">
                <div className="h-24 w-20 sm:h-28 sm:w-24 rounded-2xl overflow-hidden bg-secondary shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-medium truncate">{item.product.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">Size {item.size} · Qty {item.qty}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-foreground shrink-0"><X className="h-4 w-4" /></button>
                  </div>
                  <div className="mt-auto font-medium">₹{(item.product.price * item.qty).toLocaleString('en-IN')}</div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="rounded-3xl border border-border bg-card p-6 h-fit lg:sticky lg:top-28">
            <h2 className="font-display text-2xl">Summary</h2>
            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>₹{cartTotal.toLocaleString('en-IN')}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>Free</dd></div>
            </dl>
            <div className="mt-4 pt-4 border-t border-border flex justify-between font-display text-xl">
              <span>Total</span><span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <Button className="mt-6 w-full rounded-full bg-foreground text-background h-12">Checkout</Button>
            <p className="mt-3 text-[11px] text-muted-foreground text-center">Demo cart · checkout disabled in preview.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
