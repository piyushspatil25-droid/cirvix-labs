import React from "react";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { WhatWeDoSection } from "@/sections/WhatWeDoSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { IndustriesSection } from "@/sections/IndustriesSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection variant="home" />
      <WhatWeDoSection />
      <ProcessSection />
      <IndustriesSection />
      <FinalCtaSection />
    </>
  );
}
