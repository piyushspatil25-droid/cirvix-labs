import React from "react";
import { differentiatorsData } from "@/data/differentiators";
import { Crosshair, SectionHeader } from "@/components/SectionFrame";
import { Reveal } from "@/components/Reveal";

export function WhyCirvixSection() {
  return (
    <section
      aria-labelledby="why-cirvix-heading"
      className="relative border-b border-[#292E35] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/60 px-5 py-20 sm:px-10 md:py-28 lg:py-36">
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <Reveal>
            <SectionHeader
              eyebrow="WHY CIRVIX LABS • PRINCIPLES"
              title={
                <span id="why-cirvix-heading">
                  More Than Just Engineering.{" "}
                  <span className="text-[#FF873D]">
                    We Build Possibilities.
                  </span>
                </span>
              }
              description="Built as an engineering partner—not a generic outsourcing shop—focused on technical rigor, manufacturability, and practical product execution."
            />
          </Reveal>

          {/* Clean 2x2 architectural grid with hairline dividers and central registration crosshair */}
          <div className="relative mt-14 grid grid-cols-1 border border-[#292E35] bg-[#14181E]/60 md:grid-cols-2">
            <Crosshair
              accent
              className="hidden md:block md:absolute md:top-1/2 md:left-1/2 md:z-10 md:-translate-x-1/2 md:-translate-y-1/2"
            />

            {differentiatorsData.map((item, idx) => {
              const borderClasses = [
                "border-b border-[#292E35] md:border-r",
                "border-b border-[#292E35]",
                "border-b border-[#292E35] md:border-b-0 md:border-r",
                "",
              ][idx];

              return (
                <Reveal
                  key={item.number}
                  delay={idx * 0.08}
                  className={`group relative p-7 transition-colors duration-300 hover:bg-[#14181E] sm:p-10 ${borderClasses}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-4xl font-bold tracking-[-0.04em] text-[#292E35] transition-colors duration-300 group-hover:text-[#FF873D] sm:text-5xl">
                      {item.number}
                    </span>
                    <span className="tech-label mt-2 text-[10px] text-[#6E7682]">
                      PRINCIPLE
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#A1A7B0]">
                    {item.description}
                  </p>
                  <p className="mt-5 border-t border-[#292E35]/70 pt-4 text-xs tracking-[0.04em] text-[#6E7682]">
                    {item.detail}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
