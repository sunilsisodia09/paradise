
import HeroSection from "@/components/Home/HeroSection";
import AboutSection from "@/components/Home/AboutSection";
import Services from "@/components/Home/Services";
import PopularDestinations from "@/components/Home/PopularDestinations";
import FeaturedPackages from "@/components/Home/FeaturedPackages";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import PilgrimageSection from "@/components/Home/PilgrimageSection";
import ScrollBusRoute from "@/components/Home/ScrollBusRoute";
import Reviews from "@/components/Home/Reviews";
import Gallery from "@/components/Home/Gallery";
import HomeCTA from "@/components/Home/HomeCTA";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <Services />
      <PopularDestinations />
      <FeaturedPackages />
      <WhyChooseUs />
      <PilgrimageSection />
      <ScrollBusRoute />
      <Reviews />
      <Gallery />
      <HomeCTA />
    </main>
  );
}
