import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroMain from "@/assets/hero-main.jpg";
import heroSide from "@/assets/hero-side.jpg";

export function Hero() {
  return (
    <section className="container-px mx-auto max-w-7xl pt-28 md:pt-32">
      <div className="grid gap-4 md:gap-5 md:grid-cols-3">
        {/* Main editorial card */}
        <div className="md:col-span-2 relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[oklch(0.86_0.045_75)] aspect-[4/3] sm:aspect-[16/12] md:aspect-[16/10] hover-zoom">
          <img src={heroMain} alt="Summer arrival" className="absolute inset-0 h-full w-full object-cover object-center" />
          {/* Gradient: solid on left, fades right — on mobile covers more area */}
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, oklch(0.86 0.045 75) 40%, oklch(0.86 0.045 75 / 0.75) 60%, transparent 85%)' }} />
          <div className="relative z-10 h-full p-6 sm:p-7 md:p-10 flex flex-col justify-center">
            <div className="max-w-[58%] sm:max-w-[52%]">
              <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-foreground/60 font-medium">SS26 · Volume 04</p>
              <h1 className="mt-2 md:mt-3 font-display text-[1.9rem] sm:text-[2.6rem] md:text-[3.5rem] lg:text-[4.2rem] leading-[0.92] tracking-tight">
                Summer<br/>Arrival of<br/>Outfit.
              </h1>
              <p className="mt-3 md:mt-4 text-xs sm:text-sm md:text-[0.9rem] text-foreground/65 max-w-[220px] sm:max-w-[260px] leading-relaxed">
                Discover quality fashion that reflects your style and makes everyday enjoyable.
              </p>
              <div className="mt-4 md:mt-6 flex flex-wrap gap-2 md:gap-3">
                <Button asChild className="rounded-full bg-foreground text-background hover:bg-foreground/85 h-10 md:h-11 px-4 md:px-6 text-xs md:text-sm font-medium">
                  <Link to="/shop">Explore Collection <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4 ml-1" /></Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full h-10 md:h-11 px-4 md:px-6 text-xs md:text-sm border-foreground/25 bg-background/50 backdrop-blur-sm hover:bg-background/70">
                  <Link to="/sale">Shop the Sale</Link>
                </Button>
              </div>
            </div>
            {/* Discount badge — top-right corner */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 grid place-items-center h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem] md:h-24 md:w-24 rounded-full bg-foreground text-background shadow-lg">
              <div className="text-center leading-tight">
                <div className="font-display text-base sm:text-xl md:text-2xl font-bold">50%</div>
                <div className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.2em] uppercase">OFF</div>
              </div>
            </div>
          </div>
        </div>

        {/* Side portrait card */}
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[4/3] md:aspect-auto hover-zoom">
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


    </section>
  );
}

