import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";

export function FeaturedSlider() {
  return (
    <section className="container-px mx-auto max-w-7xl mt-24 md:mt-32">
      <div className="flex items-end justify-between mb-8 md:mb-10">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">Always trending</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl leading-[0.95]">Featured products</h2>
        </div>
      </div>
      <Carousel opts={{ align: "start", loop: true }}>
        <CarouselContent className="-ml-5">
          {products.map((p) => (
            <CarouselItem key={p.id} className="pl-5 basis-2/3 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <ProductCard product={p} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:flex items-center gap-2 justify-end mt-6">
          <CarouselPrevious className="static translate-y-0 h-11 w-11" />
          <CarouselNext className="static translate-y-0 h-11 w-11" />
        </div>
      </Carousel>
    </section>
  );
}
