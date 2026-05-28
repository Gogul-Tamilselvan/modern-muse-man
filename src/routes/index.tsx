import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { NewCollection } from "@/components/home/NewCollection";
import { FeaturedSlider } from "@/components/home/FeaturedSlider";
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
      <FeaturedSlider />
      <WhyChooseUs />
      <Newsletter />
      <SocialGrid />
    </>
  );
}
