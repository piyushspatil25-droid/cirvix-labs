import React from "react";
import Link from "next/link";
import { ArrowUpRight, CircuitBoard, Cpu, Factory } from "lucide-react";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

const homeCapabilities = [
  {
    number: "01",
    title: "PCB Design & Engineering",
    description:
      "Electronic hardware engineering, schematic design, PCB layout and design support for application-specific products.",
    href: "/services#pcb-design-engineering",
    Icon: CircuitBoard,
  },
  {
    number: "02",
    title: "Embedded Systems",
    description:
      "Embedded hardware, firmware development, microcontroller platforms and connected electronic systems.",
    href: "/services#embedded-systems-development",
    Icon: Cpu,
  },
  {
    number: "03",
    title: "Manufacturing Solutions",
    description:
      "Product prototyping, component sourcing, assembly and manufacturing support, subject to confirmed operational capabilities.",
    href: "/services#manufacturing-solutions",
    Icon: Factory,
  },
] as const;

export function WhatWeDoSection() {
  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="border-b border-[#22292E] bg-[#121619]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="WHAT WE DO"
              title={
                <span id="what-we-do-heading">
                  Engineering Solutions From Concept to Product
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

          {/* Exactly three capability blocks */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {homeCapabilities.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Reveal key={item.number} delay={index * 0.06}>
                  <article className="industrial-card group flex h-full flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#22292E] pb-5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#22292E] bg-[#0B0E10] text-[#C87945]">
                          <Icon className="h-5 w-5" strokeWidth={1.6} />
                        </span>
                        <span className="tech-label text-[#768087]">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-[#F3F4F2]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#A8B0B5] sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-[#22292E] pt-5">
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#F3F4F2] transition-colors group-hover:text-[#C87945]"
                      >
                        Explore Service
                        <ArrowUpRight className="h-4 w-4 text-[#C87945] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
