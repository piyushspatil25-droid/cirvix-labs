import type { Metadata } from "next";
import React from "react";
import { getAllResources } from "@/lib/resources";
import { PageHero } from "@/components/PageHero";
import { ResourcesList } from "@/components/ResourcesList";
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

      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            <ResourcesList posts={posts} />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
