import type { Metadata } from "next";
import React from "react";
import { getAllResources } from "@/lib/resources";
import { PageHero } from "@/components/PageHero";
import { ResourcesList } from "@/components/ResourcesList";
import { Crosshair } from "@/components/SectionFrame";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Resources & Engineering Notes",
  description:
    "Technical articles, PCB design insights, embedded systems architecture guides, and hardware development checklists from Cirvix Labs.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const posts = getAllResources();

  return (
    <>
      <PageHero
        eyebrow="RESOURCES • ENGINEERING JOURNAL"
        title={
          <>
            TECHNICAL <span className="text-[#FF873D]">INSIGHTS.</span>
          </>
        }
        description="Practical engineering notes on multilayer PCB design, embedded firmware architecture, prototyping discipline, and hardware manufacturing readiness."
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />
            <ResourcesList posts={posts} />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
