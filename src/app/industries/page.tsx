import type { Metadata } from "next";
import Image from "next/image";
import React from "react";
import { industriesData } from "@/data/industries";
import { PageHero } from "@/components/PageHero";
import { ActionButton } from "@/components/ActionButton";
import { Crosshair } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Hardware engineering applications across Industrial Automation, Robotics & Autonomous Systems, Electric Mobility, Energy & Power Electronics, IoT & Connected Devices, and Research & Deep-Tech Innovation.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES • DOMAIN APPLICATIONS"
        title={
          <>
            ENGINEERING ACROSS{" "}
            <span className="text-[#FF873D]">INDUSTRIES.</span>
          </>
        }
        description="Every sector introduces distinct electrical, environmental, regulatory, and lifecycle demands. We engineer hardware tailored to the operational realities of your domain."
        meta={[
          { label: "SECTORS", value: "06 Target Domains" },
          { label: "ENVIRONMENT", value: "Lab to Field Grade" },
          { label: "ARCHITECTURE", value: "Custom Hardware" },
          { label: "COLLABORATION", value: "Startups to Labs" },
        ]}
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <div className="space-y-12">
              {industriesData.map((industry, idx) => (
                <Reveal key={industry.id}>
                  <article
                    id={industry.id}
                    className="scroll-mt-28 overflow-hidden rounded-[4px] border border-[#292E35] bg-[#14181E]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Image */}
                      <div
                        className={`relative min-h-[260px] border-b border-[#292E35] bg-[#0B0D10] lg:col-span-5 lg:min-h-[380px] lg:border-b-0 ${
                          idx % 2 === 1
                            ? "lg:order-2 lg:border-l"
                            : "lg:border-r"
                        }`}
                      >
                        <Image
                          src={industry.image}
                          alt={industry.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/80 via-transparent to-[#0B0D10]/20" />
                        <span className="tech-label absolute top-4 left-4 rounded-[2px] border border-[#292E35] bg-[#0B0D10]/85 px-3 py-1.5 text-[11px] text-[#FF873D]">
                          SECTOR {industry.number}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
                        <div>
                          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                            {industry.title}
                          </h2>
                          <p className="mt-4 text-base leading-relaxed text-[#A1A7B0]">
                            {industry.overview}
                          </p>

                          <div className="mt-7 border-t border-[#292E35]/80 pt-6">
                            <h3 className="tech-label text-[11px] text-[#FF873D]">
                              ENGINEERING APPLICATIONS
                            </h3>
                            <ul className="mt-3.5 space-y-2.5">
                              {industry.applications.map((app) => (
                                <li
                                  key={app}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B0]"
                                >
                                  <span
                                    className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]"
                                    aria-hidden="true"
                                  />
                                  <span>{app}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-6 flex flex-wrap gap-2">
                            {industry.engineeringFocus.map((focus) => (
                              <span
                                key={focus}
                                className="rounded-[2px] border border-[#292E35] bg-[#0B0D10] px-3 py-1.5 text-xs text-[#A1A7B0]"
                              >
                                {focus}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-8 border-t border-[#292E35] pt-6">
                          <ActionButton
                            href="/contact"
                            variant="secondary"
                            size="sm"
                          >
                            Discuss {industry.title} Hardware
                          </ActionButton>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
