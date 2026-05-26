import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import banner from "@/assets/trending-banner.jpg";
import lifestyle from "@/assets/lifestyle-1.jpg";

export function TrendingBanner() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="grid gap-4 md:gap-5 md:grid-cols-[1.3fr_1fr]">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[16/10] hover-zoom" style={{background:"oklch(0.5 0.07 115)"}}>
          <img src={banner} alt="Stylish dresses" className="absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-95" />
          <div className="relative z-10 h-full p-8 md:p-12 flex flex-col justify-between text-background">
            <p className="text-xs tracking-[0.22em] uppercase opacity-80">Last week</p>
            <div className="max-w-md">
              <h2 className="font-display text-4xl md:text-5xl leading-[0.95]">
                Explore our range of <span className="italic font-normal">stylish outfits</span>.
              </h2>
              <Button asChild className="mt-6 rounded-full bg-background text-foreground hover:bg-background/90 h-11 px-5">
                <Link to="/lookbook">Discover Now</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[16/10] md:aspect-auto hover-zoom">
          <img src={lifestyle} alt="Street style" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute top-6 left-6 right-6 flex items-start justify-between text-background">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase opacity-80">Editorial</p>
              <p className="font-display text-2xl mt-1">City streetwear</p>
            </div>
            <span className="glass rounded-full px-3 py-1 text-xs text-foreground">SS26</span>
          </div>
        </div>
      </div>
    </section>
  );
}
