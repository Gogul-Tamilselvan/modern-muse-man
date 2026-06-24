import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroMain from "@/assets/hero-main.jpg";

export function Hero() {
  return (
    <section className="container-px mx-auto max-w-7xl pt-28 md:pt-32">
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[oklch(0.86_0.045_75)]">
        {/* Background image — covers entire banner */}
        <img
          src={heroMain}
          alt="Summer arrival outfit"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Gradient overlay: solid on left for text readability, fades to transparent on right */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(0.86 0.045 75) 30%, oklch(0.86 0.045 75 / 0.7) 50%, transparent 75%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex min-h-[420px] sm:min-h-[480px] md:min-h-[540px] lg:min-h-[600px] items-center p-6 sm:p-8 md:p-12 lg:p-16">
          <div className="max-w-[65%] sm:max-w-[55%] md:max-w-[50%] lg:max-w-[45%]">
            <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-foreground/60 font-medium">
              SS26 · Volume 04
            </p>
            <h1 className="mt-2 md:mt-3 font-display text-[2.2rem] sm:text-[3rem] md:text-[4rem] lg:text-[5rem] leading-[0.92] tracking-tight">
              Summer
              <br />
              Arrival of
              <br />
              Outfit.
            </h1>
            <p className="mt-3 md:mt-5 text-xs sm:text-sm md:text-base text-foreground/65 max-w-[260px] sm:max-w-[300px] leading-relaxed">
              Discover quality fashion that reflects your style and makes
              everyday enjoyable.
            </p>
            <div className="mt-5 md:mt-8 flex flex-wrap gap-2 md:gap-3">
              <Button
                asChild
                className="rounded-full bg-foreground text-background hover:bg-foreground/85 h-10 md:h-12 px-5 md:px-7 text-xs md:text-sm font-medium"
              >
                <Link to="/shop">
                  Explore Collection{" "}
                  <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4 ml-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full h-10 md:h-12 px-5 md:px-7 text-xs md:text-sm border-foreground/25 bg-background/50 backdrop-blur-sm hover:bg-background/70"
              >
                <Link to="/sale">Shop the Sale</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* 50% OFF badge — top-right */}
        <div className="absolute top-5 right-5 sm:top-7 sm:right-7 md:top-10 md:right-10 z-10 grid place-items-center h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full bg-foreground text-background shadow-lg">
          <div className="text-center leading-tight">
            <div className="font-display text-lg sm:text-xl md:text-2xl font-bold">
              50%
            </div>
            <div className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.2em] uppercase">
              OFF
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
