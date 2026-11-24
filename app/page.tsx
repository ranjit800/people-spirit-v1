import { AboutSection } from "@/components/HomePageComponents/AboutSection";
import { CapabilityStrip } from "@/components/HomePageComponents/CapabilityStrip";
import { CareersSection } from "@/components/HomePageComponents/CareersSection";
import { CsrSection } from "@/components/HomePageComponents/CsrSection";
import { HeroSection } from "@/components/HomePageComponents/HeroSection";
import { IndustriesSection } from "@/components/HomePageComponents/IndustriesSection";
import { MetricsStrip } from "@/components/HomePageComponents/MetricsStrip";
import { PilotCtaSection } from "@/components/HomePageComponents/PilotCtaSection";
import { ProcessSection } from "@/components/HomePageComponents/ProcessSection";
import { ServicesSection } from "@/components/HomePageComponents/ServicesSection";
import { TestimonialsSection } from "@/components/HomePageComponents/TestimonialsSection";
import { WhySection } from "@/components/HomePageComponents/WhySection";
import { HomeReveal } from "@/components/home-reveal";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeReveal><CapabilityStrip /></HomeReveal>
      <HomeReveal><AboutSection /></HomeReveal>
      <HomeReveal><MetricsStrip /></HomeReveal>
      <HomeReveal><ServicesSection /></HomeReveal>
      <HomeReveal><IndustriesSection /></HomeReveal>
      <HomeReveal><WhySection /></HomeReveal>
      <HomeReveal><ProcessSection /></HomeReveal>
      <HomeReveal><PilotCtaSection /></HomeReveal>
      <HomeReveal><TestimonialsSection /></HomeReveal>
      <HomeReveal><CsrSection /></HomeReveal>
      <HomeReveal><CareersSection /></HomeReveal>
    </>
  );
}
