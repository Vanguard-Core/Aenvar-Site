import Hero from "@/src/components/sections/Hero";
import SpecialtiesSection from "@/src/components/sections/SpecialtiesSection";
import ServicesSection from "@/src/components/sections/ServicesSection";
import TechnologiesSection from "@/src/components/sections/TechnologiesSection";
import CasesSection from "@/src/components/sections/CasesSection";
import ProcessSection from "@/src/components/sections/ProcessSection";
import StatsSection from "@/src/components/sections/StatsSection";
import CTASection from "@/src/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpecialtiesSection />
      <ServicesSection />
      <TechnologiesSection />
      <CasesSection />
      <ProcessSection />
      <StatsSection />
      <CTASection />
    </>
  );
}