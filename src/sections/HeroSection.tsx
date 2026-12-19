import React from "react";
import Image from "next/image";
import { ActionButton } from "@/components/ActionButton";
import { PillTag } from "@/components/SectionFrame";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-[#22292E] bg-[#0B0E10] pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-14 lg:py-28">
          {/* Left Column: Corporate Engineering Positioning */}
          <div className="lg:col-span-7">
            <PillTag className="mb-6">
              ELECTRONICS PRODUCT ENGINEERING &amp; MANUFACTURING SOLUTIONS
            </PillTag>

            <h1
              id="hero-heading"
              className="font-display font-semibold tracking-[-0.035em] text-[#F3F4F2]"
              style={{
                fontSize: "clamp(2.65rem, 5.4vw, 4.75rem)",
                lineHeight: 1.02,
              }}
            >
              <span className="block">Engineering Electronics.</span>
              <span className="block text-[#C87945]">Enabling Innovation.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.7] text-[#A8B0B5] sm:text-lg">
              We develop electronics and embedded solutions that help businesses
              turn engineering ideas into reliable, real-world products.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <ActionButton href="/services" variant="primary">
                Explore Capabilities
              </ActionButton>
              <ActionButton href="/contact" variant="secondary">
                Discuss Your Project
              </ActionButton>
            </div>
          </div>

          {/* Right Column: Single Strong Uncluttered Hardware Workbench Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[4px] border border-[#22292E] bg-[#171C20]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-workstation.jpg"
                  alt="Cirvix Labs electronics engineering workbench with oscilloscope and multilayer PCB hardware prototype"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,14,16,0.06) 0%, rgba(11,14,16,0.58) 100%)",
                  }}
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#22292E] bg-[#171C20] px-4 py-3">
                <span className="tech-label text-[10px] text-[#A8B0B5]">
                  HARDWARE • EMBEDDED • PROTOTYPING
                </span>
                <span className="tech-label text-[10px] text-[#C87945]">
                  PUNE, INDIA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
