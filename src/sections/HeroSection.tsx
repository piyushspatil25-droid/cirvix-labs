"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ActionButton } from "@/components/ActionButton";
import { Crosshair, PillTag } from "@/components/SectionFrame";
import { HeroInteractiveCanvas } from "@/components/HeroInteractiveCanvas";
import { servicesData } from "@/data/services";

const heroCapabilities = servicesData.filter((s) => s.featuredOnHome);

const capabilityImages: Record<string, string> = {
  "pcb-design-development": "/images/hero-capability.jpg",
  "embedded-systems-development": "/images/project-controller.jpg",
  "hardware-prototyping": "/images/project-telemetry.jpg",
  "manufacturing-support": "/images/project-power.jpg",
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0.72, y: 0.45, active: false });
  const [pulseEvent, setPulseEvent] = useState<{
    x: number;
    y: number;
    startedAt: number;
  } | null>(null);
  const [activeCapIndex, setActiveCapIndex] = useState(0);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.1]);

  // Smooth spring mouse micro-parallax on the macro PCB backdrop
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseParallaxX = useSpring(rawMouseX, { stiffness: 65, damping: 20 });
  const mouseParallaxY = useSpring(rawMouseY, { stiffness: 65, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setPointer({ x: nx, y: ny, active: true });
    // Subtle ±14px horizontal, ±10px vertical parallax shift
    rawMouseX.set((0.5 - nx) * 28);
    rawMouseY.set((0.5 - ny) * 20);
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button, input, select, textarea")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPulseEvent({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      startedAt: performance.now(),
    });
  };

  const activeCap = heroCapabilities[activeCapIndex] ?? heroCapabilities[0];
  const activeCapImage =
    capabilityImages[activeCap.id] || "/images/hero-capability.jpg";

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleHeroClick}
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-[#292E35] bg-[#0B0D10] pt-20"
    >
      {/* Full-bleed macro PCB background with scroll + cursor micro-parallax */}
      <motion.div
        style={{
          y: bgY,
          scale: bgScale,
          x: mouseParallaxX,
        }}
        className="pointer-events-none absolute -inset-4 z-0"
      >
        <motion.div style={{ y: mouseParallaxY }} className="relative h-full w-full">
          <Image
            src="/images/hero-pcb.jpg"
            alt="Macro dark printed circuit board with copper traces and precision hardware probe"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
        </motion.div>

        {/* Multi-layer directional dark gradient overlay for crisp headline legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(11,13,16,0.96) 0%, rgba(11,13,16,0.84) 44%, rgba(11,13,16,0.38) 76%, rgba(11,13,16,0.58) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,13,16,0.68) 0%, rgba(11,13,16,0.12) 32%, rgba(11,13,16,0.65) 75%, rgba(11,13,16,0.98) 100%)",
          }}
        />
      </motion.div>

      {/* Interactive PCB Trace Network, Electrical Pulses & Probe Hotspots */}
      <HeroInteractiveCanvas pointer={pointer} pulseEvent={pulseEvent} />

      {/* Subtle architectural hairline frame */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-5 sm:px-8">
        {/* Main Hero Content */}
        <div className="relative flex flex-1 flex-col justify-center border-x border-[#292E35]/65 px-5 py-16 sm:px-10 md:py-24 lg:py-28">
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <PillTag className="mb-7">
              HARDWARE ENGINEERING • PRODUCT DEVELOPMENT
            </PillTag>

            <h1
              className="font-display font-bold uppercase tracking-[-0.04em] text-[#F5F5F5]"
              style={{
                fontSize: "clamp(3rem, 7.6vw, 6.75rem)",
                lineHeight: 0.94,
              }}
            >
              <span className="block">FROM CONCEPT</span>
              <span className="block">
                TO <span className="text-[#FF873D]">CREATION.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#A1A7B0] sm:text-lg sm:leading-[1.65]">
              We engineer the hardware that powers tomorrow. From PCB design and
              embedded systems to prototyping and product development, we turn
              ambitious ideas into engineered reality.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <ActionButton href="/contact" variant="primary">
                Start Your Project
              </ActionButton>
              <ActionButton href="/services" variant="secondary">
                Explore Capabilities
              </ActionButton>
            </div>
          </motion.div>
        </div>

        {/* Armature-inspired Interactive Split Bottom Panel inside Hero */}
        <div className="relative grid grid-cols-1 border-x border-t border-[#292E35]/80 bg-[#0B0D10]/85 backdrop-blur-md lg:grid-cols-12">
          <Crosshair className="absolute -top-[6px] -left-[6px]" accent />
          <Crosshair className="absolute -top-[6px] -right-[6px]" accent />

          {/* Left: Interactive Featured Capability Switcher Card */}
          <div className="flex flex-col justify-between gap-5 border-b border-[#292E35]/80 p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[3px] border border-[#292E35] bg-[#14181E] sm:h-32 sm:w-32">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCap.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeCapImage}
                      alt={activeCap.title}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCap.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="tech-label text-[11px] text-[#FF873D]">
                      CORE CAPABILITY • {activeCap.number}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-2xl">
                      {activeCap.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#A1A7B0]">
                      {activeCap.homeSummary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <ActionButton
                    href={`/services#${activeCap.id}`}
                    variant="secondary"
                    size="sm"
                  >
                    Learn More
                  </ActionButton>

                  {/* 01 - 04 Interactive Capability Selector */}
                  <div
                    role="tablist"
                    aria-label="Preview core hardware capabilities"
                    className="flex items-center gap-1.5"
                  >
                    {heroCapabilities.map((cap, idx) => {
                      const isSelected = idx === activeCapIndex;
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`Preview ${cap.title}`}
                          onClick={() => setActiveCapIndex(idx)}
                          className={`h-8 min-w-[34px] cursor-pointer rounded-[2px] border px-2 font-mono text-[11px] transition-colors ${
                            isSelected
                              ? "border-[#FF873D] bg-[#FF873D]/15 text-[#FF873D]"
                              : "border-[#292E35] bg-[#14181E] text-[#6E7682] hover:border-[#A1A7B0]/50 hover:text-[#F5F5F5]"
                          }`}
                        >
                          {cap.number}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Short Engineering Overview + CTA */}
          <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <Crosshair className="hidden lg:block lg:absolute lg:-top-[6px] lg:-left-[6px]" />
            <div>
              <p className="tech-label text-[11px] text-[#6E7682]">
                INTEGRATED PRODUCT ENGINEERING
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
                Built for hardware startups, industrial companies, robotics
                teams, and research innovators who require disciplined
                electronics engineering from early proof-of-concept to
                manufacturing readiness.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <ActionButton href="/services" variant="light" size="sm">
                Explore Services
              </ActionButton>
              <span className="tech-label text-[11px] text-[#6E7682]">
                SCHEMATIC • FIRMWARE • PROTOTYPE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
