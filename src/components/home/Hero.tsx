import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroMain from "@/assets/hero-main.jpg";
import heroSide from "@/assets/hero-side.jpg";
import catSneakers from "@/assets/cat-shoes.jpg";
import catSun from "@/assets/cat-sunglasses.jpg";

export function Hero() {
  return (
    <section className="container-px mx-auto max-w-7xl pt-28 md:pt-32">
      <div className="grid gap-4 md:gap-5 md:grid-cols-3">
        {/* Main editorial card */}
        <div className="md:col-span-2 relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[oklch(0.86_0.045_75)] aspect-[16/12] md:aspect-[16/10] hover-zoom">
          <img src={heroMain} alt="Summer arrival" className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-background/10 to-transparent" />
          <div className="relative z-10 h-full p-7 md:p-12 flex flex-col justify-between">
            <div className="max-w-md">
              <p className="text-xs md:text-sm tracking-[0.22em] uppercase text-foreground/70">SS26 · Volume 04</p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95]">
                Summer<br/>Arrival of<br/>Outfit.
              </h1>
              <p className="mt-4 text-sm md:text-base text-foreground/75 max-w-sm">
                Discover quality fashion that reflects your style and makes everyday enjoyable.
              </p>
              <div className="mt-7 flex gap-3">
                <Button asChild className="rounded-full bg-foreground text-background hover:bg-foreground/90 h-11 px-5">
                  <Link to="/shop">Explore Collection <ArrowUpRight className="h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full h-11 px-5 border-foreground/20 bg-background/60 backdrop-blur">
                  <Link to="/sale">Shop the Sale</Link>
                </Button>
              </div>
            </div>
            <div className="absolute top-7 right-7 md:top-10 md:right-10 grid place-items-center h-20 w-20 md:h-28 md:w-28 rounded-full bg-foreground text-background">
              <div className="text-center leading-tight">
                <div className="font-display text-2xl md:text-3xl">50%</div>
                <div className="text-[10px] tracking-[0.2em]">OFF</div>
              </div>
            </div>
          </div>
        </div>

        {/* Side portrait card */}
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[16/12] md:aspect-auto hover-zoom">
          <img src={heroSide} alt="Featured" className="absolute inset-0 h-full w-full object-cover" />
          <Link to="/shop" className="absolute bottom-5 right-5 h-12 w-12 grid place-items-center rounded-full bg-background text-foreground hover:scale-110 transition-transform">
            <ArrowUpRight className="h-5 w-5" />
          </Link>
          <div className="absolute bottom-5 left-5 text-background">
            <p className="text-[10px] tracking-[0.25em] uppercase opacity-80">Featured</p>
            <p className="font-display text-2xl mt-1">Men · Eyewear</p>
          </div>
        </div>
      </div>

      {/* Sub cards */}
      <div className="mt-4 md:mt-5 grid gap-4 md:gap-5 md:grid-cols-2">
        <SubCard title="Trendy Sunglass" image={catSun} bg="oklch(0.88 0.018 75)" to="/shop" />
        <SubCard title="Popular Shoes" image={catSneakers} bg="oklch(0.85 0.055 50)" to="/shop" />
      </div>
    </section>
  );
}

function SubCard({ title, image, bg, to }: { title: string; image: string; bg: string; to: string }) {
  return (
    <Link to={to} className="group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[16/7] flex items-center" style={{ background: bg }}>
      <div className="pl-7 md:pl-10 z-10">
        <p className="text-xs uppercase tracking-[0.22em] text-foreground/60">Explore</p>
        <h3 className="font-display text-3xl md:text-4xl mt-2 leading-tight">{title}</h3>
      </div>
      <img src={image} alt={title} loading="lazy" className="absolute right-0 top-0 h-full w-2/3 object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-multiply opacity-90" />
      <div className="absolute bottom-5 right-5 h-11 w-11 grid place-items-center rounded-full bg-background z-10">
        <ArrowUpRight className="h-5 w-5" />
      </div>
    </Link>
  );
}
