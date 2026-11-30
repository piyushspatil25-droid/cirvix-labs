"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceDiagram } from "@/components/ServiceDiagrams";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Crosshair, SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

export function WhatWeDoSection() {
  const coreServices = servicesData.filter((s) => s.featuredOnHome);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="relative border-b border-[#292E35] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/60 px-5 py-20 sm:px-10 md:py-28 lg:py-36">
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <Reveal>
            <SectionHeader
              eyebrow="WHAT WE DO • CORE CAPABILITIES"
              title={
                <span id="what-we-do-heading">
                  Engineering Ideas Into{" "}
                  <span className="text-[#FF873D]">Reality.</span>
                </span>
              }
              description="End-to-end hardware engineering disciplines designed to move complex electronic products cleanly from schematic to factory floor."
              action={
                <ActionButton href="/services" variant="secondary" size="sm">
                  All Six Services
                </ActionButton>
              }
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {coreServices.map((service, index) => {
              const isHovered = hoveredId === service.id;
              return (
                <Reveal key={service.id} delay={index * 0.08}>
                  <div
                    onMouseEnter={() => setHoveredId(service.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="h-full"
                  >
                    <SpotlightCard className="group h-full p-6 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between border-b border-[#292E35] pb-4">
                          <span className="tech-label text-[#FF873D]">
                            {service.number} / CAPABILITY
                          </span>
                          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E7682]">
                            <span>{isHovered ? "ACTIVE" : "READY"}</span>
                            <span
                              className={`h-1.5 w-1.5 rounded-[1px] transition-colors ${
                                isHovered ? "bg-[#FF873D]" : "bg-[#292E35]"
                              }`}
                            />
                          </span>
                        </div>

                        {/* Unique animated technical SVG line-art visual */}
                        <div className="my-6 rounded-[3px] border border-[#292E35]/70 bg-[#0B0D10]/80 p-4 transition-colors duration-300 group-hover:border-[#FF873D]/35">
                          <ServiceDiagram
                            type={service.diagram}
                            active={isHovered}
                          />
                        </div>

                        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
                          {service.homeSummary}
                        </p>
                      </div>

                      <div className="mt-8 border-t border-[#292E35]/70 pt-5">
                        <Link
                          href={`/services#${service.id}`}
                          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]"
                        >
                          Explore Service
                          <ArrowUpRight className="h-4 w-4 text-[#FF873D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
