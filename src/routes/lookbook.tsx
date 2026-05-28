import { createFileRoute } from "@tanstack/react-router";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import lifestyle from "@/assets/lifestyle-1.jpg";
import banner from "@/assets/trending-banner.jpg";
import hero from "@/assets/hero-main.jpg";

export const Route = createFileRoute("/lookbook")({
  component: Lookbook,
  head: () => ({
    meta: [
      { title: "Lookbook SS26 — Maisön" },
      { name: "description", content: "Editorial photography from the SS26 Maisön collection: streetwear, leather, linen suiting." },
      { property: "og:title", content: "Lookbook SS26 — Maisön" },
      { property: "og:description", content: "Editorial photography from the SS26 collection." },
    ],
  }),
});

const grid = [
  { src: look2, span: "md:col-span-2 md:row-span-2", title: "Desert Leather" },
  { src: hero, title: "Linen Press" },
  { src: look1, title: "Concrete Black" },
  { src: lifestyle, span: "md:col-span-2", title: "City Cargo" },
  { src: banner, title: "Garden Bloom" },
  { src: look3, span: "md:row-span-2", title: "Linen Suiting" },
];

function Lookbook() {
  return (
    <section className="container-px mx-auto max-w-7xl pt-32 md:pt-40">
      <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">SS26 · Volume 04</p>
      <h1 className="mt-2 font-display text-5xl md:text-7xl leading-[0.95] max-w-3xl">The lookbook.</h1>
      <p className="mt-4 text-muted-foreground max-w-xl">A study in restraint — six looks shot between the city and the sand.</p>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 md:auto-rows-[14rem]">
        {grid.map((g, i) => (
          <figure key={i} className={`relative overflow-hidden rounded-3xl hover-zoom aspect-square md:aspect-auto ${g.span ?? ""}`}>
            <img src={g.src} alt={g.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <figcaption className="absolute bottom-4 left-4 text-background text-sm">
              <span className="block text-[10px] tracking-[0.22em] uppercase opacity-80">Look 0{i+1}</span>
              <span className="font-display text-xl">{g.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
