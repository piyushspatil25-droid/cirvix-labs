import React from "react";
import Image from "next/image";
import { ActionButton } from "@/components/ActionButton";
import { Crosshair, PillTag } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#0B0D10]"
    >
      {/* Full-width dark PCB macro visual with warm orange lighting */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/cta-pcb.jpg"
          alt="Dark macro PCB traces illuminated with warm orange rim light"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(11,13,16,0.95) 0%, rgba(11,13,16,0.82) 55%, rgba(11,13,16,0.58) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/70 px-6 py-24 sm:px-10 md:py-32 lg:py-36">
          <Crosshair className="absolute -top-[6px] -left-[6px]" accent />
          <Crosshair className="absolute -top-[6px] -right-[6px]" accent />

          <Reveal className="max-w-3xl">
            <PillTag className="mb-7">INITIATE HARDWARE DEVELOPMENT</PillTag>
            <h2
              id="final-cta-heading"
              className="font-display font-bold uppercase tracking-[-0.04em] text-[#F5F5F5]"
              style={{
                fontSize: "clamp(2.5rem, 5.8vw, 4.75rem)",
                lineHeight: 0.96,
              }}
            >
              <span className="block">HAVE AN IDEA?</span>
              <span className="block">
                LET&apos;S <span className="text-[#FF873D]">ENGINEER IT.</span>
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A7B0] sm:text-lg">
              Have a product concept, hardware challenge or engineering
              requirement? Let&apos;s make it happen.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ActionButton href="/contact" variant="primary">
                Discuss Your Project
              </ActionButton>
              <ActionButton href="/services" variant="secondary">
                View Engineering Scope
              </ActionButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
