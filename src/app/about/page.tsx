import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/sections/FinalCtaSection";
import { processSteps } from "@/data/process";

export const metadata: Metadata = {
  title: "About Cirvix Labs",
  description:
    "Cirvix Labs is a product development and electronics engineering startup in Pune, India, working across electronic hardware design, PCB engineering, embedded systems, and manufacturing solutions.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "Engineering Excellence",
    description:
      "Every schematic, PCB layout, and embedded architecture is developed from sound electrical principles, disciplined documentation, and thorough verification.",
  },
  {
    number: "02",
    title: "Practical Innovation",
    description:
      "We focus on engineering decisions that solve real technical constraints reliably—balancing performance, serviceability, and buildability over unnecessary complexity.",
  },
  {
    number: "03",
    title: "Product-Centric Development",
    description:
      "Hardware, firmware, mechanical interfaces, and manufacturability are considered together so prototypes evolve cleanly into real-world products.",
  },
] as const;

const engineeringCapabilities = [
  {
    label: "Electronics hardware engineering",
    href: "/services#electronics-control-systems",
  },
  {
    label: "PCB design and development",
    href: "/services#pcb-design-engineering",
  },
  {
    label: "Embedded systems",
    href: "/services#embedded-systems-development",
  },
  {
    label: "Industrial electronics",
    href: "/services#electronics-control-systems",
  },
  {
    label: "Product integration",
    href: "/services#product-development-integration",
  },
  {
    label: "Testing and validation",
    href: "/services#prototyping-testing-validation",
  },
  {
    label: "Manufacturing solutions",
    href: "/services#manufacturing-solutions",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT CIRVIX LABS"
        title="About Cirvix Labs"
        description="A product development and electronics engineering startup in Pune, India focused on transforming ideas into practical, reliable and scalable technology solutions."
      />

      {/* 1. Introduction */}
      <section className="border-b border-[#22292E] bg-[#121619]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-12 md:py-28">
            <Reveal className="space-y-5 text-base leading-[1.75] text-[#A8B0B5] sm:text-[17px] lg:col-span-7">
              <p className="text-lg font-medium leading-[1.65] text-[#F3F4F2] sm:text-xl">
                Cirvix Labs is a product development and electronics engineering
                startup focused on transforming ideas into practical, reliable
                and scalable technology solutions.
              </p>
              <p>
                We work across electronic hardware design, embedded systems, PCB
                engineering, product development and manufacturing solutions to
                support businesses and innovators in bringing their products to
                life.
              </p>
              <p>
                Our approach combines engineering precision, practical
                problem-solving and a focus on real-world applications.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#22292E] bg-[#171C20]">
                <Image
                  src="/images/about-workstation.jpg"
                  alt="Cirvix Labs electronics engineering workbench and PCB verification equipment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. What We Stand For */}
      <section className="border-b border-[#22292E] bg-[#0B0E10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-20 md:py-28">
            <Reveal>
              <SectionHeader
                eyebrow="WHAT WE STAND FOR"
                title="Core Engineering Principles"
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {principles.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 0.06}>
                  <article className="industrial-card h-full p-7">
                    <span className="tech-label text-[#C87945]">
                      {item.number}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F3F4F2]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A8B0B5] sm:text-[15px]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineering Capabilities */}
      <section className="border-b border-[#22292E] bg-[#121619]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-20 md:py-28">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <SectionHeader
                  eyebrow="ENGINEERING CAPABILITIES"
                  title="Integrated Technical Disciplines"
                  description="Structured engineering capabilities covering the path from early electronic architecture through verification and manufacturing preparation."
                />
                <div className="mt-8">
                  <ActionButton href="/services" variant="secondary" size="sm">
                    Explore Services
                  </ActionButton>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-7">
                <ul className="divide-y divide-[#22292E] border-y border-[#22292E]">
                  {engineeringCapabilities.map((cap, idx) => (
                    <li key={cap.label}>
                      <Link
                        href={cap.href}
                        className="group flex min-h-[56px] items-center justify-between gap-4 py-3.5 transition-colors"
                      >
                        <span className="flex items-center gap-4">
                          <span className="tech-label text-[#C87945]">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-base font-medium text-[#F3F4F2] transition-colors group-hover:text-[#C87945] sm:text-lg">
                            {cap.label}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#768087] transition-colors group-hover:text-[#C87945]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Engineering Approach */}
      <section className="border-b border-[#22292E] bg-[#0B0E10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-20 md:py-28">
            <Reveal>
              <SectionHeader
                eyebrow="OUR ENGINEERING APPROACH"
                title="Design → Develop → Validate → Produce"
              />
            </Reveal>

            <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.05}>
                  <li className="h-full rounded-[4px] border border-[#22292E] bg-[#171C20] p-6">
                    <span className="tech-label text-[#C87945]">
                      {step.number}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold tracking-[0.04em] text-[#F3F4F2]">
                      {step.phase}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0B5]">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Our Vision & 6. Our Mission */}
      <section className="border-b border-[#22292E] bg-[#121619]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 py-20 md:grid-cols-2 md:py-28">
            <Reveal>
              <div className="h-full rounded-[4px] border border-[#22292E] border-t-2 border-t-[#C87945] bg-[#171C20] p-8 sm:p-10">
                <p className="tech-label text-[#C87945]">OUR VISION</p>
                <p className="mt-5 font-display text-xl font-medium leading-relaxed text-[#F3F4F2] sm:text-2xl">
                  To contribute to the development of reliable, practical and
                  innovative electronic products that address real-world
                  engineering challenges.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-[4px] border border-[#22292E] border-t-2 border-t-[#A96A43] bg-[#171C20] p-8 sm:p-10">
                <p className="tech-label text-[#C87945]">OUR MISSION</p>
                <p className="mt-5 font-display text-xl font-medium leading-relaxed text-[#F3F4F2] sm:text-2xl">
                  To make product development more accessible through
                  engineering expertise, thoughtful design and practical
                  technology solutions.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
