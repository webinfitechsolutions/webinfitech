import Hero from "@/components/sections/Hero";
import ServicesPreview from "@/components/sections/ServicesPreview";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import WorkPreview from "@/components/sections/WorkPreview";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Process />
      <WhyUs />
      <WorkPreview />
      <Testimonials />
      <FAQ />
      <CTASection />
    </>
  );
}
