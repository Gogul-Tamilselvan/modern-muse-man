import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-full bg-foreground" />
              <span className="font-display text-xl font-semibold">MAISÖN</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              A modern menswear house built on craft, restraint, and the textures of the street. Made in limited runs.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 grid place-items-center rounded-full border border-border hover:bg-foreground hover:text-background transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Shop", items: [["New Arrival","/"],["Sneakers","/shop"],["Jackets","/shop"],["Sale","/sale"]] },
            { title: "House", items: [["Lookbook","/lookbook"],["Stores","/contact"],["Journal","/"],["Sustainability","/"]] },
            { title: "Support", items: [["Contact","/contact"],["Shipping","/"],["Returns","/"],["Size Guide","/"]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm uppercase tracking-[0.18em] text-foreground">{col.title}</h4>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {col.items.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="hover:text-foreground">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Maisön Studio. All rights reserved.</p>
          <p>Crafted in Mumbai · Shipped across India</p>
        </div>
      </div>
    </footer>
  );
}
