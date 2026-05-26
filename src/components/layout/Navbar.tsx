import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "New Arrival" },
  { to: "/shop", label: "Shop" },
  { to: "/sale", label: "Sale" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { cartCount, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 md:pt-5">
      <nav
        className={`mx-3 md:mx-6 rounded-full border border-border/60 transition-all ${
          scrolled ? "glass shadow-[var(--shadow-soft)]" : "bg-background/60 backdrop-blur"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-4 md:px-6 h-14 md:h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-full bg-foreground" />
            <span className="font-display text-lg font-semibold tracking-tight">MAISÖN</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-7 text-sm">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-foreground/70 hover:text-foreground transition-colors data-[status=active]:text-foreground data-[status=active]:font-medium"
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="icon" className="rounded-full hidden sm:inline-flex" aria-label="Search">
              <Search className="h-[18px] w-[18px]" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full relative" aria-label="Wishlist" asChild>
              <Link to="/shop">
                <Heart className="h-[18px] w-[18px]" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] grid place-items-center rounded-full bg-foreground text-background">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full relative" aria-label="Cart" asChild>
              <Link to="/cart">
                <ShoppingBag className="h-[18px] w-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] grid place-items-center rounded-full bg-foreground text-background">
                    {cartCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hidden sm:inline-flex" aria-label="Account">
              <User className="h-[18px] w-[18px]" />
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label="Menu">
                  <Menu className="h-[18px] w-[18px]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[88%] sm:w-96 p-0">
                <SheetHeader className="p-6 border-b">
                  <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
                </SheetHeader>
                <ul className="p-6 space-y-5">
                  {links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className="font-display text-3xl tracking-tight hover:text-muted-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
