"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ServiceDiagram,
  type ServiceDiagramKey,
} from "@/components/ServiceDiagrams";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

const homeCapabilities: Array<{
  id: string;
  number: string;
  title: string;
  description: string;
  href: string;
  diagram: ServiceDiagramKey;
}> = [
  {
    id: "pcb-design-engineering",
    number: "01",
    title: "PCB Design & Engineering",
    description:
      "Electronic hardware engineering, schematic design, PCB layout and design support for application-specific products.",
    href: "/services#pcb-design-engineering",
    diagram: "pcb",
  },
  {
    id: "embedded-systems-development",
    number: "02",
    title: "Embedded Systems",
    description:
      "Embedded hardware, firmware development, microcontroller platforms and connected electronic systems.",
    href: "/services#embedded-systems-development",
    diagram: "embedded",
  },
  {
    id: "manufacturing-solutions",
    number: "03",
    title: "Manufacturing Solutions",
    description:
      "Product prototyping, component sourcing, assembly and manufacturing support, subject to confirmed operational capabilities.",
    href: "/services#manufacturing-solutions",
    diagram: "manufacturing",
  },
];

export function WhatWeDoSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="relative bg-[#10141A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="WHAT WE DO • CORE CAPABILITIES"
              title={
                <span id="what-we-do-heading">
                  Engineering Solutions From{" "}
                  <span className="text-[#FF873D]">Concept to Product.</span>
                </span>
              }
              description="From electronic hardware and embedded development to product integration and manufacturing support, Cirvix Labs brings engineering disciplines together to develop practical technology solutions."
              action={
                <ActionButton href="/services" variant="secondary" size="sm">
                  All Six Services
                </ActionButton>
              }
            />
          </Reveal>

          {/* Exactly three interactive Spotlight capability blocks */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {homeCapabilities.map((item, index) => {
              const isHovered = hoveredId === item.id;
              return (
                <Reveal key={item.id} delay={index * 0.06}>
                  <div
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="h-full"
                  >
                    <SpotlightCard className="group h-full p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between border-b border-[#292E35] pb-4">
                          <span className="tech-label text-[#FF873D]">
                            {item.number} / CAPABILITY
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

                        <div className="my-5 rounded-[3px] border border-[#292E35]/70 bg-[#0B0D10]/80 p-3.5 transition-colors duration-300 group-hover:border-[#FF873D]/40">
                          <ServiceDiagram
                            type={item.diagram}
                            className="h-24 w-full"
                            active={isHovered}
                          />
                        </div>

                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-7 border-t border-[#292E35]/70 pt-4">
                        <Link
                          href={item.href}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]"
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
