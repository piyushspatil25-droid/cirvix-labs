import type { Metadata } from "next";
import React from "react";
import { projectsData } from "@/data/projects";
import { PageHero } from "@/components/PageHero";
import { WorkGallery } from "@/components/WorkGallery";
import { Crosshair } from "@/components/SectionFrame";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore hardware engineering case studies across PCB design, embedded systems, hardware prototyping, and power electronics.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR WORK • CASE STUDIES"
        title={
          <>
            BUILT WITH <span className="text-[#FF873D]">PRECISION.</span>
          </>
        }
        description="Selected hardware architecture, PCB layout, and embedded engineering case studies. Only authentic, approved projects are published."
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />
            <WorkGallery projects={projectsData} />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
