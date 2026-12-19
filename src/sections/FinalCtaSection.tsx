import React from "react";
import { ActionButton } from "@/components/ActionButton";
import { PillTag } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#0B0E10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-28">
          <Reveal>
            <div className="rounded-[4px] border border-[#22292E] border-t-2 border-t-[#C87945] bg-[#171C20] px-6 py-14 sm:px-12 md:py-16">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <PillTag className="mb-4">INITIATE ENGINEERING</PillTag>
                  <h2
                    id="final-cta-heading"
                    className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F4F2] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
                  >
                    Have an Idea? Let&apos;s Engineer It.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#A8B0B5] sm:text-lg">
                    Tell us what you are building and where you need engineering
                    support.
                  </p>
                </div>

                <div className="shrink-0">
                  <ActionButton href="/contact" variant="primary">
                    Start a Project
                  </ActionButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
