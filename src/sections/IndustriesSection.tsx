import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="border-b border-[#22292E] bg-[#0B0E10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="INDUSTRIES"
              title={
                <span id="industries-heading">
                  Engineering Across Industries
                </span>
              }
              description="Application-focused electronics engineering tailored to the electrical, mechanical, and operational requirements of industrial and deep-tech domains."
              action={
                <ActionButton href="/industries" variant="secondary" size="sm">
                  View Applications
                </ActionButton>
              }
            />
          </Reveal>

          {/* Compact, restrained 6-industry grid */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, index) => (
              <Reveal key={industry.id} delay={index * 0.04}>
                <Link
                  href={`/industries#${industry.id}`}
                  className="industrial-card group flex h-full flex-col justify-between p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="tech-label text-[#C87945]">
                      {industry.number}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#768087] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C87945]" />
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F3F4F2] transition-colors group-hover:text-[#C87945]">
                      {industry.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A8B0B5]">
                      {industry.shortTag}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
