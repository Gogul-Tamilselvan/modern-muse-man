import { Instagram } from "lucide-react";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import lifestyle from "@/assets/lifestyle-1.jpg";
import hero from "@/assets/hero-side.jpg";
import sun from "@/assets/cat-sunglasses.jpg";

const tiles = [hero, look2, lifestyle, look1, sun, look3];

export function SocialGrid() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Follow the house</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95]">@maison.studio</h2>
        </div>
        <a href="#" className="hidden sm:inline-flex items-center gap-2 text-sm hover:underline underline-offset-4">
          <Instagram className="h-4 w-4" /> Follow
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {tiles.map((src, i) => (
          <a key={i} href="#" className="group relative aspect-square overflow-hidden rounded-2xl">
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors grid place-items-center">
              <Instagram className="h-5 w-5 text-background opacity-0 group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
