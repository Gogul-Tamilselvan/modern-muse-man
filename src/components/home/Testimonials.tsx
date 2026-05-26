import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import { Star } from "lucide-react";

const reviews = [
  { img: t1, name: "Joniba William", role: "Creative Director", quote: "I like to order on this way. The fit, the fabric, the finish — every piece is considered." },
  { img: t2, name: "Marcus Aldridge", role: "Photographer", quote: "Maisön has become my whole wardrobe. Quiet, intentional, the best basics I own." },
  { img: t3, name: "Kenji Park", role: "Architect", quote: "The Ivory Cloud Hoodie alone justifies the brand. Soft, structured, timeless." },
];

export function Testimonials() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] items-center">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">What people said</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[0.95]">
            “I like to order<br/>on this way.”
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">
            Discover the latest in fashion trends and accessories at Maisön. Where style meets quality.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-foreground text-foreground" />)}
            </div>
            <span className="text-sm text-muted-foreground">4.9 · 12,400 reviews</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 md:gap-5">
          {reviews.map((r, i) => (
            <article key={i} className={`rounded-3xl overflow-hidden bg-card border border-border ${i === 1 ? "sm:translate-y-6" : ""}`}>
              <div className="aspect-[4/5] overflow-hidden">
                <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed">{r.quote}</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm font-medium">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
