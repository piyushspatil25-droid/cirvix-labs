"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ActionButton } from "@/components/ActionButton";
import { PillTag } from "@/components/SectionFrame";
import { HeroInteractiveCanvas } from "@/components/HeroInteractiveCanvas";

const disciplineLinks = [
  { label: "PCB Design", href: "/services#pcb-design-development" },
  { label: "Embedded Systems", href: "/services#embedded-systems-development" },
  { label: "Electronics Development", href: "/services#electronics-engineering" },
  { label: "Hardware Prototyping", href: "/services#hardware-prototyping" },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0.72, y: 0.45, active: false });
  const [pulseEvent, setPulseEvent] = useState<{
    x: number;
    y: number;
    startedAt: number;
  } | null>(null);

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

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleHeroClick}
      className="relative flex min-h-[78vh] flex-col justify-between overflow-hidden bg-[#0B0D10] pt-20 pb-12"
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
        <motion.div
          style={{ y: mouseParallaxY }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-pcb.jpg"
            alt="Macro dark printed circuit board with copper traces and precision hardware probe"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
        </motion.div>

        {/* Directional dark gradient scrim for crisp headline legibility */}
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
              "linear-gradient(180deg, rgba(11,13,16,0.68) 0%, rgba(11,13,16,0.12) 32%, rgba(11,13,16,0.68) 78%, rgba(11,13,16,0.98) 100%)",
          }}
        />
      </motion.div>

      {/* Interactive PCB Trace Network, Electrical Pulses & Probe Hotspots */}
      <HeroInteractiveCanvas pointer={pointer} pulseEvent={pulseEvent} />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-5 sm:px-8">
        <div className="relative flex flex-1 flex-col justify-center py-14 md:py-20 lg:py-24">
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
              Electronics engineering and product development—from PCB design
              and embedded systems to functional hardware prototyping.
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

        {/* Slim Bottom Discipline Quick-Link Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-[#292E35]/70 bg-[#0F1318]/80 px-5 py-3.5 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {disciplineLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="tech-label inline-flex min-h-[32px] items-center gap-2 text-[11px] text-[#A1A7B0] transition-colors hover:text-[#FF873D]"
              >
                <span
                  className="h-1 w-1 rounded-[1px] bg-[#FF873D]"
                  aria-hidden="true"
                />
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            href="/services"
            className="tech-label inline-flex min-h-[32px] items-center gap-1.5 text-[11px] text-[#F5F5F5] transition-colors hover:text-[#FF873D]"
          >
            All Services
            <ArrowUpRight className="h-3.5 w-3.5 text-[#FF873D]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
