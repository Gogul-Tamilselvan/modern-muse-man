import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";

export function LookbookTeaser() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-10">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Lookbook · SS26</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95] max-w-xl">
            Shop now & discover why we are the brand for your best deal.
          </h2>
        </div>
        <Link to="/lookbook" className="inline-flex items-center gap-2 self-start md:self-end text-sm group">
          View full lookbook
          <span className="h-10 w-10 grid place-items-center rounded-full bg-foreground text-background group-hover:rotate-45 transition-transform">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      <div className="grid gap-4 md:gap-5 md:grid-cols-3 md:[grid-template-rows:repeat(2,18rem)]">
        <Link to="/lookbook" className="md:row-span-2 relative overflow-hidden rounded-3xl hover-zoom aspect-[4/5] md:aspect-auto">
          <img src={look2} alt="Desert leather" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute bottom-5 left-5 text-background">
            <p className="text-xs tracking-[0.22em] uppercase opacity-80">Look 02</p>
            <p className="font-display text-2xl">Desert Leather</p>
          </div>
        </Link>
        <Link to="/lookbook" className="relative overflow-hidden rounded-3xl hover-zoom aspect-[4/3] md:aspect-auto">
          <img src={look1} alt="Concrete black" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute bottom-5 left-5 text-background">
            <p className="text-xs tracking-[0.22em] uppercase opacity-80">Look 01</p>
            <p className="font-display text-2xl">Concrete Black</p>
          </div>
        </Link>
        <Link to="/lookbook" className="relative overflow-hidden rounded-3xl hover-zoom aspect-[4/3] md:aspect-auto">
          <img src={look3} alt="Linen suiting" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute bottom-5 left-5 text-foreground">
            <p className="text-xs tracking-[0.22em] uppercase opacity-80">Look 03</p>
            <p className="font-display text-2xl">Linen Suiting</p>
          </div>
        </Link>
      </div>
    </section>
  );
}
