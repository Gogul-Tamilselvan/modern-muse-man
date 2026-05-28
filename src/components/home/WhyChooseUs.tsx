import { Sparkles, Truck, RotateCcw, ShieldCheck, Layers, Headphones } from "lucide-react";

const items = [
  { Icon: Sparkles, title: "Premium Quality", text: "Crafted from the world's finest mills." },
  { Icon: Truck, title: "Fast Shipping", text: "Free express delivery over ₹1,999." },
  { Icon: RotateCcw, title: "Easy Returns", text: "30 days, no questions asked." },
  { Icon: ShieldCheck, title: "Secure Payments", text: "Encrypted, PCI-compliant checkout." },
  { Icon: Layers, title: "Limited Drops", text: "New collections every fortnight." },
  { Icon: Headphones, title: "24/7 Support", text: "A real human, anytime." },
];

export function WhyChooseUs() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="mb-10">
        <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Why Maisön</p>
        <h2 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95]">Built different.</h2>
      </div>
      <div className="grid gap-3 md:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-3xl bg-card border border-border p-6 hover:shadow-[var(--shadow-soft)] transition-shadow">
            <div className="h-11 w-11 rounded-full bg-foreground text-background grid place-items-center">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-medium">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
