import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { Crosshair, SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative border-b border-[#292E35] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/60 px-5 py-20 sm:px-10 md:py-28 lg:py-36">
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <Reveal>
            <SectionHeader
              eyebrow="SECTORS • APPLICATIONS"
              title={
                <span id="industries-heading">
                  Engineering Across{" "}
                  <span className="text-[#FF873D]">Industries.</span>
                </span>
              }
              description="Domain-aware hardware development engineered for the electrical, thermal, and mechanical realities of specialized industries."
              action={
                <ActionButton href="/industries" variant="secondary" size="sm">
                  Explore Industries
                </ActionButton>
              }
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, index) => (
              <Reveal key={industry.id} delay={index * 0.06}>
                <Link
                  href={`/industries#${industry.id}`}
                  className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[4px] border border-[#292E35] bg-[#14181E] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF873D]/60"
                >
                  {/* Background image */}
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Dark gradient overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,13,16,0.45) 0%, rgba(11,13,16,0.72) 50%, rgba(11,13,16,0.96) 100%)",
                    }}
                  />
                  {/* Top animated orange edge line */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 z-10 h-[2px] w-0 bg-[#FF873D] transition-all duration-300 group-hover:w-full"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="tech-label rounded-[2px] border border-[#292E35] bg-[#0B0D10]/80 px-2.5 py-1 text-[11px] text-[#FF873D]">
                      {industry.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#292E35] bg-[#0B0D10]/75 text-[#A1A7B0] transition-colors group-hover:border-[#FF873D] group-hover:text-[#FF873D]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]">
                      {industry.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A1A7B0]">
                      {industry.shortDescription}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
