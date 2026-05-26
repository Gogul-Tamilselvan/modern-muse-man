import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { NewCollection } from "@/components/home/NewCollection";
import { TrendingBanner } from "@/components/home/TrendingBanner";
import { FeaturedSlider } from "@/components/home/FeaturedSlider";
import { Testimonials } from "@/components/home/Testimonials";
import { LookbookTeaser } from "@/components/home/LookbookTeaser";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Newsletter } from "@/components/home/Newsletter";
import { SocialGrid } from "@/components/home/SocialGrid";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <NewCollection />
      <TrendingBanner />
      <FeaturedSlider />
      <Testimonials />
      <LookbookTeaser />
      <WhyChooseUs />
      <Newsletter />
      <SocialGrid />
    </>
  );
}
