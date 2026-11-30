import React from "react";
import { HeroSection } from "@/sections/HeroSection";
import { WhatWeDoSection } from "@/sections/WhatWeDoSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { FeaturedProjectsSection } from "@/sections/FeaturedProjectsSection";
import { IndustriesSection } from "@/sections/IndustriesSection";
import { WhyCirvixSection } from "@/sections/WhyCirvixSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhatWeDoSection />
      <ProcessSection />
      <FeaturedProjectsSection />
      <IndustriesSection />
      <WhyCirvixSection />
      <FinalCtaSection />
    </>
  );
}
