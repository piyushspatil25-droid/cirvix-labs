import React from "react";
import { Compass, Cpu, CheckCircle2, Factory } from "lucide-react";
import { processSteps } from "@/data/process";
import { SectionHeader } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";

const stepIcons = [Compass, Cpu, CheckCircle2, Factory];

export function ProcessSection() {
  return (
    <section
      aria-labelledby="approach-heading"
      className="border-b border-[#22292E] bg-[#121619]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="OUR APPROACH"
              title={
                <span id="approach-heading">
                  From Engineering Concept to Real-World Application
                </span>
              }
            />
          </Reveal>

          {/* Horizontal four-stage process on desktop, vertical sequence on mobile */}
          <div className="relative mt-14">
            {/* Desktop connecting line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-0 left-0 hidden h-[1px] bg-[#22292E] lg:block"
            />
            {/* Mobile vertical connecting line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-6 w-[1px] bg-[#22292E] lg:hidden"
            />

            <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4">
              {processSteps.map((step, index) => {
                const Icon = stepIcons[index] || Cpu;
                return (
                  <li key={step.number} className="relative flex pl-16 lg:pl-0">
                    <Reveal delay={index * 0.06} className="flex w-full flex-col">
                      <div className="absolute top-0 left-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border border-[#2E373E] bg-[#0B0E10] text-[#C87945] lg:relative lg:mb-6">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>

                      <div className="flex-1 rounded-[4px] border border-[#22292E] bg-[#171C20] p-6">
                        <span className="tech-label text-[#C87945]">
                          {step.number}
                        </span>
                        <h3 className="mt-3 font-display text-lg font-semibold tracking-[0.04em] text-[#F3F4F2]">
                          {step.phase}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0B5]">
                          {step.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
