import { Link } from "@tanstack/react-router";
import { Home, Search, Heart, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const { cartCount } = useStore();
  const items: { to: string; label: string; Icon: typeof Home; badge?: number }[] = [
    { to: "/", label: "Home", Icon: Home },
    { to: "/shop", label: "Shop", Icon: Search },
    { to: "/lookbook", label: "Saved", Icon: Heart },
    { to: "/cart", label: "Bag", Icon: ShoppingBag, badge: cartCount },
    { to: "/contact", label: "Me", Icon: User },
  ];

  return (
    <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="glass rounded-full border border-border/60 shadow-[var(--shadow-float)] px-2 py-1.5 flex items-center gap-1">
        {items.map(({ to, label, Icon, badge }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="relative px-3 py-2 rounded-full text-foreground/70 data-[status=active]:bg-foreground data-[status=active]:text-background flex items-center justify-center"
            aria-label={label}
          >
            <Icon className="h-5 w-5" />
            {badge ? (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] grid place-items-center rounded-full bg-foreground text-background border border-background">
                {badge}
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
