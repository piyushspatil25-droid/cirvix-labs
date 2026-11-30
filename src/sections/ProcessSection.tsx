"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Cpu, Wrench, Factory } from "lucide-react";
import { processSteps } from "@/data/process";
import { Crosshair, SectionHeader } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";

const stepIcons = [Compass, Cpu, Wrench, Factory];

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 55%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      aria-labelledby="process-heading"
      className="tech-grid-bg relative border-b border-[#292E35] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div
          ref={containerRef}
          className="relative border-x border-[#292E35]/60 bg-[#0B0D10]/85 px-5 py-20 sm:px-10 md:py-28 lg:py-36"
        >
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <Reveal>
            <SectionHeader
              eyebrow="ENGINEERING PROCESS • 01 — 04"
              title={
                <span id="process-heading">
                  From First Idea to{" "}
                  <span className="text-[#FF873D]">Final Hardware.</span>
                </span>
              }
              description="A structured, transparent engineering workflow built to eliminate ambiguity, surface risks early, and keep every revision aligned with production."
            />
          </Reveal>

          {/* Desktop Horizontal Timeline + Mobile Vertical Timeline */}
          <div className="relative mt-16">
            {/* Desktop connecting hairline + scroll-animated orange fill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[26px] right-0 left-0 hidden h-[1px] bg-[#292E35] lg:block"
            >
              <motion.div
                style={{ scaleX: lineScale }}
                className="h-full w-full origin-left bg-[#FF873D]"
              />
            </div>

            {/* Mobile vertical connecting hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[26px] w-[1px] bg-[#292E35] lg:hidden"
            >
              <motion.div
                style={{ scaleY: lineScale }}
                className="h-full w-full origin-top bg-[#FF873D]"
              />
            </div>

            <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
              {processSteps.map((step, index) => {
                const Icon = stepIcons[index] || Cpu;
                const isSelected = activeStep === index;
                const isCompletedOrActive = index <= activeStep;

                return (
                  <li
                    key={step.number}
                    onMouseEnter={() => setActiveStep(index)}
                    onClick={() => setActiveStep(index)}
                    className="relative cursor-pointer pl-16 lg:pl-0"
                  >
                    <Reveal delay={index * 0.08}>
                      {/* Interactive Step node */}
                      <div
                        className={`absolute top-0 left-0 flex h-[52px] w-[52px] items-center justify-center rounded-[3px] border transition-all duration-300 lg:relative lg:mb-8 ${
                          isSelected
                            ? "border-[#FF873D] bg-[#FF873D] text-[#0B0D10]"
                            : isCompletedOrActive
                            ? "border-[#FF873D]/60 bg-[#14181E] text-[#FF873D]"
                            : "border-[#292E35] bg-[#14181E] text-[#FF873D]"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                        <span
                          className={`absolute -right-1 -bottom-1 h-2 w-2 rounded-[1px] transition-colors ${
                            isSelected ? "bg-[#F5F5F5]" : "bg-[#FF873D]"
                          }`}
                        />
                      </div>

                      <div
                        className={`rounded-[4px] border bg-[#14181E]/90 p-6 transition-all duration-200 ${
                          isSelected
                            ? "-translate-y-1 border-[#FF873D]/65"
                            : "border-[#292E35] hover:border-[#FF873D]/45"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="tech-label text-[#FF873D]">
                            {step.number}
                          </span>
                          <span
                            className={`tech-label text-[11px] transition-colors ${
                              isSelected ? "text-[#FF873D]" : "text-[#6E7682]"
                            }`}
                          >
                            {isSelected ? "ACTIVE STAGE" : "STAGE"}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-semibold tracking-[0.04em] text-[#F5F5F5]">
                          {step.phase}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A7B0]">
                          {step.description}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-[#292E35]/80 pt-4">
                          {step.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#A1A7B0]"
                            >
                              <span
                                className="mt-1.5 h-1 w-1 shrink-0 bg-[#FF873D]"
                                aria-hidden="true"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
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
