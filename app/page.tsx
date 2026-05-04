import AboutUsSection from "@/components/sections/about-us";
import Education from "@/components/sections/education";
import HeroSection from "@/components/sections/hero-section";
import OurClasses from "@/components/sections/our-classes";
import ServiceSection from "@/components/sections/services";
import StarFormSection from "@/components/sections/starform-section";
import StatisticsSection from "@/components/sections/statistics";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiceSection />
      <AboutUsSection />
      <OurClasses />
      <Education />
      <StatisticsSection />
      <StarFormSection />
    </>
  );
}
