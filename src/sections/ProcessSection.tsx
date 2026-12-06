"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Cpu, Wrench, Factory } from "lucide-react";
import { processSteps } from "@/data/process";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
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
      className="relative bg-[#10141A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div ref={containerRef} className="py-20 md:py-24 lg:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="ENGINEERING PROCESS • 01 — 04"
              title={
                <span id="process-heading">
                  From First Idea to{" "}
                  <span className="text-[#FF873D]">Final Hardware.</span>
                </span>
              }
              action={
                <ActionButton href="/about" variant="secondary" size="sm">
                  Our Approach
                </ActionButton>
              }
            />
          </Reveal>

          {/* Clean 4-Step Horizontal Strip on Desktop / Vertical on Mobile */}
          <div className="relative mt-14">
            {/* Desktop connecting hairline + scroll-animated orange fill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[24px] right-0 left-0 hidden h-[1px] bg-[#292E35] lg:block"
            >
              <motion.div
                style={{ scaleX: lineScale }}
                className="h-full w-full origin-left bg-[#FF873D]"
              />
            </div>

            {/* Mobile vertical connecting hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[24px] w-[1px] bg-[#292E35] lg:hidden"
            >
              <motion.div
                style={{ scaleY: lineScale }}
                className="h-full w-full origin-top bg-[#FF873D]"
              />
            </div>

            <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4">
              {processSteps.map((step, index) => {
                const Icon = stepIcons[index] || Cpu;
                const isSelected = activeStep === index;

                return (
                  <li
                    key={step.number}
                    onMouseEnter={() => setActiveStep(index)}
                    onClick={() => setActiveStep(index)}
                    className="relative cursor-pointer pl-16 lg:pl-0"
                  >
                    <Reveal delay={index * 0.06}>
                      {/* Step icon node */}
                      <div
                        className={`absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-[3px] border transition-all duration-300 lg:relative lg:mb-6 ${
                          isSelected
                            ? "border-[#FF873D] bg-[#FF873D] text-[#0B0D10]"
                            : "border-[#292E35] bg-[#151A22] text-[#FF873D]"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>

                      <div
                        className={`rounded-[4px] border bg-[#151A22] p-5 transition-all duration-200 ${
                          isSelected
                            ? "-translate-y-1 border-[#FF873D]/60"
                            : "border-[#292E35] hover:border-[#FF873D]/40"
                        }`}
                      >
                        <span className="tech-label text-[11px] text-[#FF873D]">
                          {step.number}
                        </span>
                        <h3 className="mt-2.5 font-display text-lg font-semibold tracking-[0.04em] text-[#F5F5F5]">
                          {step.phase}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A7B0]">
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
