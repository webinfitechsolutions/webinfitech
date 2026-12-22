import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import ServicesPreview from "@/components/sections/ServicesPreview";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import WorkPreview from "@/components/sections/WorkPreview";
import ProductTeaser from "@/components/sections/ProductTeaser";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesPreview />
      <WorkPreview />
      <ProductTeaser />
      <Process />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <CTASection />
    </>
  );
}
