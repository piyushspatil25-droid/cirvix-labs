import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";
import { AboutSection } from "@/sections/AboutSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";
import { servicesData } from "@/data/services";
import { processSteps } from "@/data/process";
import { differentiatorsData } from "@/data/differentiators";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering Ideas. Building Possibilities. Learn about Cirvix Labs — your Electronics Engineering & Product Development Partner for PCB Design, Embedded Systems, Electronics Development, and Hardware Prototyping.",
  alternates: { canonical: "/about" },
};

const philosophyPoints = [
  {
    number: "01",
    title: "First-Principles Engineering",
    body: "Every schematic decision, stack-up choice, and firmware architecture is derived from electrical, thermal, and mechanical requirements rather than templates or guesswork.",
  },
  {
    number: "02",
    title: "Manufacturability From Day One",
    body: "Prototypes should not require a ground-up redesign to reach production. Component availability, DFM clearances, and test access are evaluated early in the design cycle.",
  },
  {
    number: "03",
    title: "Clear Technical Ownership",
    body: "Clients receive structured design packages, documented trade-offs, and version-controlled files—so the hardware remains maintainable long after initial delivery.",
  },
  {
    number: "04",
    title: "Verification Over Assumption",
    body: "Real hardware behaves differently on the bench than on a screen. Structured bring-up, measurement, and fault testing are treated as core parts of design.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT CIRVIX LABS • ELECTRONICS ENGINEERING & PRODUCT DEVELOPMENT PARTNER"
        title={
          <>
            ENGINEERING IDEAS.{" "}
            <span className="text-[#FF873D]">BUILDING POSSIBILITIES.</span>
          </>
        }
        description="Good ideas deserve great engineering. We partner with startups, businesses, and innovators to bridge the gap between concepts and functional hardware products."
        meta={[
          { label: "POSITIONING", value: "Engineering Partner" },
          { label: "CORE FOCUS", value: "PCB • Embedded • Proto" },
          { label: "FOUNDED", value: "[TO BE CONFIRMED]" },
          { label: "DISCIPLINE", value: "Concept to Creation" },
        ]}
      />

      {/* Official About Cirvix Labs Section */}
      <AboutSection variant="page" />

      {/* Vision & Mission */}
      <section className="bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 py-16 md:grid-cols-2 md:py-24">
            <Reveal className="tech-card p-8 sm:p-10">
              <p className="tech-label text-[#FF873D]">01 / VISION</p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                A Trusted Partner for Next-Generation Hardware.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A7B0]">
                To enable ambitious teams—from early-stage innovators to
                industrial leaders—to build dependable, thoughtfully engineered
                hardware products without compromising technical integrity.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="tech-card p-8 sm:p-10">
              <p className="tech-label text-[#FF873D]">02 / MISSION</p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                Deliver Disciplined Engineering From Concept to Creation.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A7B0]">
                To combine electronics engineering, multilayer PCB design,
                embedded systems, prototyping, and manufacturing readiness into
                an integrated development practice grounded in clarity, rigor,
                and collaboration.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Cirvix Labs & Engineering Philosophy */}
      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-20 md:py-28">
            <Reveal>
              <SectionHeader
                eyebrow="WHY CIRVIX LABS • PRINCIPLES"
                title={
                  <>
                    More Than Just Engineering.{" "}
                    <span className="text-[#FF873D]">
                      We Build Possibilities.
                    </span>
                  </>
                }
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {differentiatorsData.map((point, index) => (
                <Reveal key={point.number} delay={index * 0.06}>
                  <div className="tech-card h-full p-7 sm:p-8">
                    <span className="font-display text-3xl font-bold tracking-[-0.04em] text-[#FF873D]">
                      {point.number}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F5F5F5]">
                      {point.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
                      {point.description}
                    </p>
                    <p className="mt-4 border-t border-[#292E35]/70 pt-3.5 text-xs text-[#6E7682]">
                      {point.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-16">
              <Reveal>
                <p className="tech-label text-[#FF873D]">
                  ENGINEERING PHILOSOPHY
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                  How We Think About Hardware.
                </h3>
              </Reveal>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                {philosophyPoints.map((point, index) => (
                  <Reveal key={point.number} delay={index * 0.05}>
                    <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                      <span className="tech-label text-[11px] text-[#FF873D]">
                        {point.number}
                      </span>
                      <h4 className="mt-3 font-display text-lg font-semibold text-[#F5F5F5]">
                        {point.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A7B0]">
                        {point.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Our Approach */}
      <section className="bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-20 md:py-28">

            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <p className="tech-label text-[#FF873D]">CORE CAPABILITIES</p>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                  Integrated Disciplines Under One Roof.
                </h2>
                <ul className="mt-8 divide-y divide-[#292E35] border-y border-[#292E35]">
                  {servicesData.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between py-4"
                    >
                      <span className="font-display text-base font-medium text-[#F5F5F5]">
                        {service.title}
                      </span>
                      <span className="tech-label text-[11px] text-[#FF873D]">
                        {service.number}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <ActionButton href="/services" variant="secondary" size="sm">
                    Inspect Technical Scope
                  </ActionButton>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-6">
                <p className="tech-label text-[#FF873D]">OUR APPROACH</p>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                  Structured Execution, Zero Black Boxes.
                </h2>
                <div className="mt-8 space-y-4">
                  {processSteps.map((step) => (
                    <div
                      key={step.number}
                      className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="tech-label text-[#FF873D]">
                          {step.number}
                        </span>
                        <h3 className="font-display text-base font-semibold tracking-[0.04em] text-[#F5F5F5]">
                          {step.phase}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A7B0]">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
