import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-24 lg:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="SECTORS • APPLICATIONS"
              title={
                <span id="industries-heading">
                  Engineering Across{" "}
                  <span className="text-[#FF873D]">Industries.</span>
                </span>
              }
              action={
                <ActionButton href="/industries" variant="secondary" size="sm">
                  Explore All Industries
                </ActionButton>
              }
            />
          </Reveal>

          {/* Compact 3x2 visual sector strip — title only, links straight to /industries#<id> */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, index) => (
              <Reveal key={industry.id} delay={index * 0.05}>
                <Link
                  href={`/industries#${industry.id}`}
                  className="group relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-[4px] border border-[#292E35] bg-[#151A22] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF873D]/60"
                >
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,13,16,0.35) 0%, rgba(11,13,16,0.68) 55%, rgba(11,13,16,0.95) 100%)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 z-10 h-[2px] w-0 bg-[#FF873D] transition-all duration-300 group-hover:w-full"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="tech-label rounded-[2px] border border-[#292E35] bg-[#0B0D10]/85 px-2.5 py-1 text-[10px] text-[#FF873D]">
                      {industry.number}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#292E35] bg-[#0B0D10]/80 text-[#A1A7B0] transition-colors group-hover:border-[#FF873D] group-hover:text-[#FF873D]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="relative z-10 font-display text-lg font-semibold tracking-[-0.02em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D] sm:text-xl">
                    {industry.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
