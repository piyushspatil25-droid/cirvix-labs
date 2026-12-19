import React from "react";
import { HeroSection } from "@/sections/HeroSection";
import { WhatWeDoSection } from "@/sections/WhatWeDoSection";
import { IndustriesSection } from "@/sections/IndustriesSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

/**
 * Cirvix Labs Homepage — Five main content sections:
 * 1. Hero
 * 2. What We Do (3 capability blocks)
 * 3. Industries (6 focus sectors)
 * 4. Our Approach (DESIGN -> DEVELOP -> VALIDATE -> PRODUCE)
 * 5. Final CTA
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhatWeDoSection />
      <IndustriesSection />
      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
