import type { Metadata } from "next";
import React from "react";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ServiceIndex } from "@/components/ServiceIndex";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Electronics Engineering & Manufacturing Services",
  description:
    "Explore Cirvix Labs services: PCB Design & Engineering, Embedded Systems Development, Electronics & Control Systems, Product Development & Integration, Prototyping & Validation, and Manufacturing Solutions.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const serviceListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cirvix Labs Engineering Services",
    itemListElement: servicesData.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.overview,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        areaServed: "IN",
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceListJsonLd),
        }}
      />

      <PageHero
        eyebrow="SERVICES • CAPABILITIES"
        title="Electronics Engineering & Manufacturing Solutions"
        description="Six structured engineering and product-development capabilities designed to guide electronic hardware from initial schematic through verification and manufacturing preparation."
        action={
          <ActionButton href="/contact" variant="primary" size="sm">
            Request a Quote
          </ActionButton>
        }
      />

      <section className="border-b border-[#22292E] bg-[#121619]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            {/* Mobile quick-jump pills */}
            <div className="mb-10 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {servicesData.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[3px] border border-[#22292E] bg-[#171C20] px-3.5 text-xs font-medium text-[#A8B0B5] hover:border-[#C87945] hover:text-[#F3F4F2]"
                >
                  <span className="font-mono-tech text-[#C87945]">
                    {service.number}
                  </span>
                  <span>{service.shortTitle}</span>
                </a>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <ServiceIndex services={servicesData} />

              <div className="space-y-8 lg:col-span-8">
                {servicesData.map((service) => (
                  <Reveal key={service.id}>
                    <article
                      id={service.id}
                      className="scroll-mt-28 rounded-[4px] border border-[#22292E] bg-[#171C20] p-6 sm:p-9"
                    >
                      <div className="border-b border-[#22292E] pb-5">
                        <span className="tech-label text-[#C87945]">
                          SERVICE {service.number}
                        </span>
                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F3F4F2] sm:text-3xl">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[#A8B0B5]">
                          {service.overview}
                        </p>
                      </div>

                      <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div>
                          <h3 className="tech-label text-[11px] text-[#F3F4F2]">
                            CAPABILITIES
                          </h3>
                          <ul className="mt-4 space-y-2.5">
                            {service.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A8B0B5]"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[#C87945]"
                                  aria-hidden="true"
                                />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="tech-label text-[11px] text-[#F3F4F2]">
                            TYPICAL DELIVERABLES
                          </h3>
                          <ul className="mt-4 space-y-2.5">
                            {service.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A8B0B5]"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[#768087]"
                                  aria-hidden="true"
                                />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {service.scopeNote && (
                        <div className="mt-7 rounded-[3px] border border-[#22292E] bg-[#0B0E10]/70 px-4 py-3 text-xs leading-relaxed text-[#A8B0B5]">
                          <span className="tech-label mr-2 text-[10px] text-[#C87945]">
                            SCOPE NOTE:
                          </span>
                          {service.scopeNote}
                        </div>
                      )}

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#22292E] pt-6">
                        <span className="text-xs text-[#768087]">
                          Discuss technical scope for {service.shortTitle}
                        </span>
                        <ActionButton
                          href={`/contact?service=${encodeURIComponent(
                            service.enquiryOption
                          )}`}
                          variant="primary"
                          size="sm"
                        >
                          Request a Quote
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
