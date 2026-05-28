import { Link } from "@tanstack/react-router";
import shoes from "@/assets/cat-shoes.jpg";
import tee from "@/assets/cat-tshirt.jpg";
import hoodie from "@/assets/cat-hoodie.jpg";
import jacket from "@/assets/cat-jacket.jpg";
import watch from "@/assets/cat-watch.jpg";
import sun from "@/assets/cat-sunglasses.jpg";
import bag from "@/assets/cat-bag.jpg";
import acc from "@/assets/cat-acc.jpg";
import { ArrowUpRight } from "lucide-react";

const cats = [
  { name: "Trendy\nSunglass", img: sun },
  { name: "Popular\nShoes", img: shoes },
  { name: "Premium\nWatches", img: watch },
  { name: "Street\nHoodies", img: hoodie },
  { name: "Leather\nBags", img: bag },
  { name: "Classic\nJackets", img: jacket },
  { name: "Fresh\nT-Shirts", img: tee },
  { name: "Cool\nAccessories", img: acc },
];

export function CategoryGrid() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
        <h2 className="font-display text-4xl md:text-5xl leading-[0.95] max-w-xl">
          Browse by{" "}
          <span className="italic font-normal text-muted-foreground">
            categories
          </span>
        </h2>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
        >
          View all <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* 2-col grid, 1:1 square cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {cats.map((c) => (
          <Link
            key={c.name}
            to="/shop"
            className="group relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl"
          >
            {/* Full bleed image */}
            <img
              src={c.img}
              alt={c.name.replace("\n", " ")}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
            />

            {/* Dark gradient overlay — bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 flex items-end justify-between">
              <p className="font-display text-lg md:text-xl leading-tight text-white whitespace-pre-line">
                {c.name}
              </p>
              <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/30 inline-flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-white group-hover:text-foreground">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
