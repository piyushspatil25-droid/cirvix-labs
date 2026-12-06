"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceDiagram } from "@/components/ServiceDiagrams";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

const compactDescriptions: Record<string, string> = {
  "pcb-design-development":
    "Multilayer schematics, layout, routing, and DFM validation.",
  "embedded-systems-development":
    "MCU architecture, firmware development, and system integration.",
  "hardware-prototyping":
    "Proof-of-concept rigs, functional prototypes, and bench testing.",
  "manufacturing-support":
    "Fabrication coordination, BOM sourcing, and assembly readiness.",
};

export function WhatWeDoSection() {
  const coreServices = servicesData.filter((s) => s.featuredOnHome);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="relative bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-24 lg:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="WHAT WE DO • CORE CAPABILITIES"
              title={
                <span id="what-we-do-heading">
                  Engineering Ideas Into{" "}
                  <span className="text-[#FF873D]">Reality.</span>
                </span>
              }
              action={
                <ActionButton href="/services" variant="secondary" size="sm">
                  All Six Services
                </ActionButton>
              }
            />
          </Reveal>

          {/* Compact 4-column single row on desktop */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreServices.map((service, index) => {
              const isHovered = hoveredId === service.id;
              return (
                <Reveal key={service.id} delay={index * 0.06}>
                  <div
                    onMouseEnter={() => setHoveredId(service.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="h-full"
                  >
                    <SpotlightCard className="group h-full p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="tech-label text-[11px] text-[#FF873D]">
                            {service.number}
                          </span>
                          <span
                            className={`h-1.5 w-1.5 rounded-[1px] transition-colors ${
                              isHovered ? "bg-[#FF873D]" : "bg-[#292E35]"
                            }`}
                          />
                        </div>

                        {/* Compact animated technical SVG visual */}
                        <div className="my-4 rounded-[3px] border border-[#292E35]/70 bg-[#0B0D10]/80 p-3 transition-colors duration-300 group-hover:border-[#FF873D]/35">
                          <ServiceDiagram
                            type={service.diagram}
                            className="h-20 w-full"
                            active={isHovered}
                          />
                        </div>

                        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                          {service.shortTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A7B0]">
                          {compactDescriptions[service.id] ??
                            service.homeSummary}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#292E35]/70 pt-3.5">
                        <Link
                          href={`/services#${service.id}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]"
                        >
                          Explore
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF873D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
