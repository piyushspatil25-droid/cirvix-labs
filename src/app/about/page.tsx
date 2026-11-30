import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { Crosshair, SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/sections/FinalCtaSection";
import { servicesData } from "@/data/services";
import { processSteps } from "@/data/process";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cirvix Labs — our hardware engineering philosophy, integrated product development capabilities, and collaborative approach.",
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
        eyebrow="ABOUT CIRVIX LABS • HARDWARE ENGINEERING"
        title={
          <>
            BUILT FOR <span className="text-[#FF873D]">REAL HARDWARE.</span>
          </>
        }
        description="Cirvix Labs is a hardware engineering and product development company dedicated to transforming technical concepts into reliable, manufacturable electronic systems."
        meta={[
          { label: "POSITIONING", value: "Hardware & Product Dev" },
          { label: "FOUNDED", value: "[TO BE CONFIRMED]" },
          { label: "HEADQUARTERS", value: "[TO BE CONFIRMED]" },
          { label: "DISCIPLINE", value: "Concept to Production" },
        ]}
      />

      {/* About & Our Story */}
      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-20 sm:px-10 md:py-28">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="tech-label text-[#FF873D]">OUR STORY</p>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
                  Bridging the Gap Between Early Idea and Engineered Product.
                </h2>
              </Reveal>

              <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-[#A1A7B0] lg:col-span-7">
                <p>
                  Building physical electronic products requires more than
                  drawing a circuit board or flashing sample firmware. Teams
                  frequently stall in the handoff between schematic capture,
                  multilayer PCB layout, embedded software, functional
                  prototyping, and manufacturing preparation.
                </p>
                <p>
                  Cirvix Labs was established to bring these disciplines under a
                  single engineering-first workflow—partnering with hardware
                  startups, industrial organizations, robotics teams, research
                  labs, and independent innovators to build hardware that holds
                  up in the real world.
                </p>
                <p className="rounded-[3px] border border-[#292E35] bg-[#14181E] p-4 text-sm text-[#A1A7B0]">
                  <span className="tech-label text-[11px] text-[#FF873D]">
                    COMPANY BACKGROUND — [TO BE CONFIRMED]
                  </span>
                  <span className="mt-2 block">
                    Add founding team bios, company registration details, lab
                    location, and verified milestones here once finalized.
                  </span>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative grid grid-cols-1 border-x border-[#292E35]/60 md:grid-cols-2">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <Reveal className="border-b border-[#292E35] p-8 sm:p-12 md:border-r md:border-b-0">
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

            <Reveal delay={0.08} className="p-8 sm:p-12">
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

      {/* Engineering Philosophy */}
      <section className="tech-grid-bg border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 bg-[#0B0D10]/88 px-5 py-20 sm:px-10 md:py-28">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <Reveal>
              <SectionHeader
                eyebrow="ENGINEERING PHILOSOPHY"
                title={
                  <>
                    How We Think About{" "}
                    <span className="text-[#FF873D]">Hardware.</span>
                  </>
                }
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {philosophyPoints.map((point, index) => (
                <Reveal key={point.number} delay={index * 0.06}>
                  <div className="tech-card h-full p-7">
                    <span className="tech-label text-[#FF873D]">
                      {point.number}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F5F5F5]">
                      {point.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
                      {point.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Our Approach */}
      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-20 sm:px-10 md:py-28">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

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
