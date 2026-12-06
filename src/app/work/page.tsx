import type { Metadata } from "next";
import React from "react";
import { projectsData } from "@/data/projects";
import { PageHero } from "@/components/PageHero";
import { WorkGallery } from "@/components/WorkGallery";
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

      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            <WorkGallery projects={projectsData} />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
