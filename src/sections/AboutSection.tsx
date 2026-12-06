import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PillTag } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

const coreFocusAreas = [
  {
    number: "01",
    title: "PCB Design",
    detail: "Schematic architecture & multilayer layout",
    href: "/services#pcb-design-development",
  },
  {
    number: "02",
    title: "Embedded Systems",
    detail: "MCU firmware, drivers & system integration",
    href: "/services#embedded-systems-development",
  },
  {
    number: "03",
    title: "Electronics Development",
    detail: "Custom circuits, analog & power stages",
    href: "/services#electronics-engineering",
  },
  {
    number: "04",
    title: "Hardware Prototyping",
    detail: "Functional builds, bring-up & DFM readiness",
    href: "/services#hardware-prototyping",
  },
] as const;

interface AboutSectionProps {
  /** "home" renders a concise teaser linking to /about; "page" renders the full narrative + visuals */
  variant?: "home" | "page";
}

export function AboutSection({ variant = "home" }: AboutSectionProps) {
  if (variant === "home") {
    return (
      <section
        id="about-cirvix"
        aria-labelledby="about-cirvix-heading"
        className="relative overflow-hidden bg-[#10141A]"
      >
        {/* Smooth tonal bridge from Hero (#0B0D10) into About (#10141A) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0D10] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-24 md:py-28 lg:py-32">
            {/* Full-width top header so left copy & right visual align flush below */}
            <Reveal className="max-w-3xl">
              <PillTag className="mb-5">
                <span className="sm:hidden">
                  ABOUT CIRVIX LABS • ENGINEERING PARTNER
                </span>
                <span className="hidden sm:inline">
                  ABOUT CIRVIX LABS • ELECTRONICS ENGINEERING PARTNER
                </span>
              </PillTag>

              <h2
                id="about-cirvix-heading"
                className="font-display font-bold tracking-[-0.035em] text-[#F5F5F5]"
                style={{
                  fontSize: "clamp(2.15rem, 4.4vw, 3.5rem)",
                  lineHeight: 1.05,
                }}
              >
                Engineering Ideas.{" "}
                <span className="text-[#FF873D]">Building Possibilities.</span>
              </h2>
            </Reveal>

            {/* Flush, balanced 12-column editorial layout */}
            <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Clean Narrative + Borderless Editorial Quote */}
              <Reveal className="lg:col-span-6">
                <div className="space-y-5 text-base leading-[1.75] text-[#A1A7B0] sm:text-[17px]">
                  <p className="text-lg leading-[1.65] font-medium text-[#F5F5F5]">
                    At Cirvix Labs, we believe every great innovation begins
                    with an idea — but turning that idea into reality takes
                    engineering, precision, and the right execution.
                  </p>

                  <p>
                    We bridge the gap between concepts and functional hardware
                    across{" "}
                    <span className="text-[#F5F5F5]">
                      PCB Design, Embedded Systems, Electronics Development, and
                      Hardware Prototyping
                    </span>
                    —helping startups, businesses, and innovators turn ambitious
                    concepts into reliable products.
                  </p>

                  {/* Clean borderless editorial pull-quote */}
                  <blockquote className="mt-7 border-l-2 border-[#FF873D] py-1 pl-5">
                    <p className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
                      Good ideas deserve great engineering.
                    </p>
                  </blockquote>
                </div>

                <div className="mt-8">
                  <ActionButton href="/about" variant="primary" size="sm">
                    Read More About Us
                  </ActionButton>
                </div>
              </Reveal>

              {/* Right Column: Softly Blended Workstation Photo */}
              <Reveal delay={0.08} className="lg:col-span-6">
                <div className="relative">
                  {/* Subtle ambient glow behind hardware photography */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-2xl opacity-60 blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle at 65% 40%, rgba(255,135,61,0.12), transparent 65%)",
                    }}
                  />

                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#0B0D10] ring-1 ring-white/[0.08] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                    <Image
                      src="/images/about-workstation.jpg"
                      alt="Cirvix Labs electronics engineering workstation with oscilloscope and multilayer PCB prototype"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    {/* Soft radial perimeter vignette to integrate cleanly with #10141A */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, transparent 48%, rgba(16,20,26,0.68) 100%)",
                      }}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Full detailed version rendered on /about
  return (
    <section
      id="about-cirvix"
      aria-labelledby="about-cirvix-heading"
      className="relative bg-[#10141A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-20 md:py-28">
          <Reveal>
            <div className="max-w-3xl">
              <p className="tech-label text-[#FF873D]">
                WHO WE ARE • ENGINEERING PARTNER
              </p>
              <h2
                id="about-cirvix-heading"
                className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-3xl"
              >
                Turning Ideas Into Reliable, Production-Ready Hardware.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Full Approved Copy */}
            <Reveal className="flex flex-col justify-between lg:col-span-6">
              <div className="space-y-5 text-base leading-[1.72] text-[#A1A7B0] sm:text-[17px]">
                <p className="text-lg leading-[1.65] font-medium text-[#F5F5F5] sm:text-xl">
                  At Cirvix Labs, we believe every great innovation begins with
                  an idea — but turning that idea into reality takes
                  engineering, precision, and the right execution.
                </p>

                <p>
                  We are an engineering-driven technology venture focused on{" "}
                  <span className="text-[#F5F5F5]">PCB Design</span>,{" "}
                  <span className="text-[#F5F5F5]">Embedded Systems</span>,{" "}
                  <span className="text-[#F5F5F5]">
                    Electronics Development
                  </span>
                  , and{" "}
                  <span className="text-[#F5F5F5]">Hardware Prototyping</span>.
                </p>

                <p>
                  We bridge the gap between concepts and functional products by
                  providing end-to-end engineering solutions that help startups,
                  businesses, and innovators bring their ideas to life.
                </p>

                <p>
                  From designing custom electronic circuits and developing
                  embedded solutions to prototyping and preparing products for
                  manufacturing, we approach every project with a focus on{" "}
                  <span className="text-[#F5F5F5]">
                    reliability, performance, and scalability
                  </span>
                  .
                </p>

                <blockquote className="my-7 rounded-[3px] border border-[#292E35] border-l-2 border-l-[#FF873D] bg-[#151A22] px-6 py-5">
                  <p className="tech-label text-[10px] text-[#FF873D]">
                    OUR PHILOSOPHY
                  </p>
                  <p className="mt-2.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
                    Good ideas deserve great engineering.
                  </p>
                </blockquote>

                <p>
                  Whether you&apos;re a startup building your first prototype, a
                  business developing a new product, or an innovator exploring
                  what&apos;s possible, Cirvix Labs is here to engineer the
                  journey with you.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#292E35] pt-7">
                <div>
                  <p className="tech-label text-[10px] text-[#6E7682]">
                    CIRVIX LABS
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold tracking-[0.02em] text-[#F5F5F5] sm:text-xl">
                    From Concept to Creation
                    <span className="text-[#FF873D]">.</span>
                  </p>
                </div>

                <ActionButton href="/contact" variant="primary" size="sm">
                  Partner With Us
                </ActionButton>
              </div>
            </Reveal>

            {/* Right Column: Curated Hardware Visuals + 4 Key Focus Pillars */}
            <Reveal delay={0.08} className="flex flex-col gap-5 lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#292E35] bg-[#151A22]">
                <Image
                  src="/images/about-workstation.jpg"
                  alt="Cirvix Labs electronics engineering workstation with oscilloscope and multilayer PCB prototype"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,13,16,0.08) 0%, rgba(11,13,16,0.72) 100%)",
                  }}
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
                  <span className="tech-label rounded-[2px] border border-[#292E35] bg-[#0B0D10]/90 px-3 py-1.5 text-[10px] text-[#F5F5F5]">
                    ENGINEERING WORKSTATION
                  </span>
                  <span className="tech-label hidden text-[10px] text-[#FF873D] sm:inline">
                    DESIGN • VERIFY • BUILD
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#292E35] bg-[#151A22]">
                  <Image
                    src="/images/hero-capability.jpg"
                    alt="Precision multilayer matte-black PCB layout assembly"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/30 to-transparent" />
                  <span className="tech-label absolute bottom-2.5 left-2.5 text-[9px] tracking-[0.1em] text-[#F5F5F5] sm:bottom-3 sm:left-3 sm:text-[10px] sm:tracking-[0.14em]">
                    PCB LAYOUTS
                  </span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#292E35] bg-[#151A22]">
                  <Image
                    src="/images/project-controller.jpg"
                    alt="Functional enclosed embedded hardware prototype"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/35 to-transparent" />
                  <span className="tech-label absolute bottom-2.5 left-2.5 text-[9px] leading-tight tracking-[0.1em] text-[#F5F5F5] sm:bottom-3 sm:left-3 sm:text-[10px] sm:tracking-[0.14em]">
                    HARDWARE PROTOTYPES
                  </span>
                </div>
              </div>

              <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#292E35] pb-3.5">
                  <span className="tech-label text-[11px] text-[#FF873D]">
                    CORE ENGINEERING FOCUS
                  </span>
                  <span className="tech-label text-[10px] text-[#6E7682]">
                    END-TO-END PARTNER
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {coreFocusAreas.map((item) => (
                    <Link
                      key={item.number}
                      href={item.href}
                      className="group flex items-start justify-between gap-3 rounded-[3px] border border-[#292E35] bg-[#0B0D10]/80 p-3.5 transition-colors duration-200 hover:border-[#FF873D]/60"
                    >
                      <div>
                        <span className="tech-label text-[10px] text-[#FF873D]">
                          {item.number}
                        </span>
                        <h3 className="mt-1.5 font-display text-sm font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A7B0]">
                          {item.detail}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6E7682] transition-colors group-hover:text-[#FF873D]" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
