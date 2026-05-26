import { createContext, useContext, useState, useMemo, type ReactNode } from "react";
import type { Product } from "@/data/products";

type CartItem = { product: Product; size: string; qty: number };

type StoreCtx = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (p: Product, size?: string) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
  cartCount: number;
  cartTotal: number;
};

const Ctx = createContext<StoreCtx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart = (p: Product, size = p.sizes[0]) => {
    setCart((c) => {
      const existing = c.find((i) => i.product.id === p.id && i.size === size);
      if (existing) return c.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { product: p, size, qty: 1 }];
    });
  };
  const removeFromCart = (id: string) => setCart((c) => c.filter((i) => i.product.id !== id));
  const toggleWishlist = (id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  const isWished = (id: string) => wishlist.includes(id);

  const value = useMemo<StoreCtx>(
    () => ({
      cart, wishlist, addToCart, removeFromCart, toggleWishlist, isWished,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      cartTotal: cart.reduce((n, i) => n + i.qty * i.product.price, 0),
    }),
    [cart, wishlist]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
};
