import type { Metadata } from "next";
import React from "react";
import { servicesData } from "@/data/services";
import { PageHero } from "@/components/PageHero";
import { ServiceIndex } from "@/components/ServiceIndex";
import { ServiceDiagram } from "@/components/ServiceDiagrams";
import { ActionButton } from "@/components/ActionButton";
import { Crosshair } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-spectrum hardware engineering services: PCB Design & Development, Embedded Systems, Hardware Prototyping, Electronics Engineering, Hardware Testing & Validation, and Manufacturing Support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES • TECHNICAL CAPABILITIES"
        title={
          <>
            ENGINEERING{" "}
            <span className="text-[#FF873D]">CAPABILITIES.</span>
          </>
        }
        description="Six integrated hardware engineering disciplines structured to take products from schematic capture and embedded architecture through verified prototypes and manufacturing transfer."
        action={
          <ActionButton href="/contact" variant="primary" size="sm">
            Request Engineering Scope
          </ActionButton>
        }
        meta={[
          { label: "DISCIPLINES", value: "06 Core Services" },
          { label: "ENGAGEMENT", value: "Turnkey or Modular" },
          { label: "OWNERSHIP", value: "Full Native Files" },
          { label: "STANDARDS", value: "IPC & DFM Driven" },
        ]}
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            {/* Mobile horizontal quick jump */}
            <div className="mb-10 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {servicesData.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[3px] border border-[#292E35] bg-[#14181E] px-3.5 text-xs font-medium text-[#A1A7B0] hover:border-[#FF873D] hover:text-[#F5F5F5]"
                >
                  <span className="text-[#FF873D]">{service.number}</span>
                  <span>{service.shortTitle}</span>
                </a>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <ServiceIndex services={servicesData} />

              <div className="space-y-12 lg:col-span-8">
                {servicesData.map((service) => (
                  <Reveal key={service.id}>
                    <article
                      id={service.id}
                      className="scroll-mt-28 rounded-[4px] border border-[#292E35] bg-[#14181E] p-6 sm:p-9"
                    >
                      {/* Header */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292E35] pb-5">
                        <div>
                          <span className="tech-label text-[#FF873D]">
                            SERVICE {service.number}
                          </span>
                          <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                        <div className="w-40 rounded-[3px] border border-[#292E35] bg-[#0B0D10] p-2">
                          <ServiceDiagram
                            type={service.diagram}
                            className="h-16 w-full"
                          />
                        </div>
                      </div>

                      {/* Overview */}
                      <div className="mt-6">
                        <h3 className="tech-label text-[11px] text-[#6E7682]">
                          OVERVIEW
                        </h3>
                        <p className="mt-2.5 text-base leading-relaxed text-[#A1A7B0]">
                          {service.overview}
                        </p>
                      </div>

                      {/* Capabilities + Technical Scope */}
                      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#292E35]/80 pt-7 md:grid-cols-2">
                        <div>
                          <h3 className="tech-label text-[11px] text-[#FF873D]">
                            CAPABILITIES
                          </h3>
                          <ul className="mt-3.5 space-y-2.5">
                            {service.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B0]"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]"
                                  aria-hidden="true"
                                />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="tech-label text-[11px] text-[#FF873D]">
                            TECHNICAL SCOPE
                          </h3>
                          <ul className="mt-3.5 space-y-2.5">
                            {service.technicalScope.map((scope) => (
                              <li
                                key={scope}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B0]"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[#A1A7B0]"
                                  aria-hidden="true"
                                />
                                <span>{scope}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Deliverables + Development Process */}
                      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#292E35]/80 pt-7 md:grid-cols-2">
                        <div>
                          <h3 className="tech-label text-[11px] text-[#F5F5F5]">
                            DELIVERABLES
                          </h3>
                          <ul className="mt-3.5 space-y-2.5">
                            {service.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B0]"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]"
                                  aria-hidden="true"
                                />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="tech-label text-[11px] text-[#F5F5F5]">
                            DEVELOPMENT PROCESS
                          </h3>
                          <ol className="mt-3.5 space-y-2.5">
                            {service.developmentProcess.map((step, i) => (
                              <li
                                key={step}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A7B0]"
                              >
                                <span className="tech-label mt-1 text-[10px] text-[#FF873D]">
                                  0{i + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      {/* Related Technologies */}
                      <div className="mt-8 border-t border-[#292E35]/80 pt-6">
                        <h3 className="tech-label text-[11px] text-[#6E7682]">
                          RELATED TECHNOLOGIES
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {service.relatedTechnologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[2px] border border-[#292E35] bg-[#0B0D10] px-3 py-1.5 text-xs text-[#A1A7B0]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Enquiry CTA */}
                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#292E35] pt-6">
                        <p className="text-xs uppercase tracking-[0.12em] text-[#6E7682]">
                          Need {service.shortTitle} support?
                        </p>
                        <ActionButton
                          href={`/contact?service=${encodeURIComponent(
                            service.title
                          )}`}
                          variant="primary"
                          size="sm"
                        >
                          Enquire About {service.shortTitle}
                        </ActionButton>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
