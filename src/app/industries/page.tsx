import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { PageHero } from "@/components/PageHero";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Electronics engineering and product development across Industrial Automation, Robotics & Autonomous Systems, Energy Storage & Power Electronics, Electric Mobility, IoT & Connected Devices, and Aerospace & Research Electronics.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES • APPLICATIONS"
        title="Engineering Across Industries"
        description="Domain-aware electronic hardware, embedded systems, and product development aligned with real operating requirements across six engineering sectors."
      />

      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            {/* Quick sector jump bar */}
            <div className="mb-12 flex flex-wrap gap-2">
              {industriesData.map((industry) => (
                <a
                  key={industry.id}
                  href={`#${industry.id}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border border-[#292E35] bg-[#151A22] px-3.5 text-xs font-medium text-[#A1A7B0] transition-colors hover:border-[#FF873D] hover:text-[#F5F5F5]"
                >
                  <span className="font-mono-tech text-[#FF873D]">
                    {industry.number}
                  </span>
                  <span>{industry.title}</span>
                </a>
              ))}
            </div>

            <div className="space-y-8">
              {industriesData.map((industry) => (
                <Reveal key={industry.id}>
                  <article
                    id={industry.id}
                    className="scroll-mt-28 rounded-[4px] border border-[#292E35] bg-[#151A22] p-6 sm:p-9"
                  >
                    <div className="border-b border-[#292E35] pb-6">
                      <span className="tech-label text-[#FF873D]">
                        SECTOR {industry.number}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                        {industry.title}
                      </h2>
                      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#A1A7B0]">
                        {industry.overview}
                      </p>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-3">
                      {/* Engineering Challenges */}
                      <div>
                        <h3 className="tech-label text-[11px] text-[#F5F5F5]">
                          ENGINEERING CHALLENGES
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {industry.challenges.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B0]"
                            >
                              <span
                                className="mt-2 h-1 w-1 shrink-0 bg-[#6E7682]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Relevant Cirvix Capabilities */}
                      <div>
                        <h3 className="tech-label text-[11px] text-[#F5F5F5]">
                          CIRVIX CAPABILITIES
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {industry.cirvixCapabilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B0]"
                            >
                              <span
                                className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Typical Applications */}
                      <div>
                        <h3 className="tech-label text-[11px] text-[#F5F5F5]">
                          TYPICAL APPLICATIONS
                        </h3>
                        <ul className="mt-4 space-y-2.5">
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
                    </div>

                    {industry.note && (
                      <div className="mt-7 rounded-[3px] border border-[#292E35] bg-[#0B0D10]/70 px-4 py-3 text-xs leading-relaxed text-[#A1A7B0]">
                        <span className="tech-label mr-2 text-[10px] text-[#FF873D]">
                          SCOPE CLARIFICATION:
                        </span>
                        {industry.note}
                      </div>
                    )}

                    {/* Related Services + Enquiry CTA */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#292E35] pt-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="tech-label text-[10px] text-[#6E7682]">
                          RELATED SERVICES:
                        </span>
                        {industry.relatedServices.map((svc) => (
                          <Link
                            key={svc.href}
                            href={svc.href}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-[3px] border border-[#292E35] bg-[#0B0D10] px-3 text-xs text-[#F5F5F5] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                          >
                            {svc.label}
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#FF873D]" />
                          </Link>
                        ))}
                      </div>

                      <ActionButton href="/contact" variant="primary" size="sm">
                        Enquire for {industry.title}
                      </ActionButton>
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
