import React from "react";
import { Crosshair, PillTag } from "./SectionFrame";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  meta?: Array<{ label: string; value: string }>;
  action?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  meta,
  action,
}: PageHeroProps) {
  return (
    <section className="tech-grid-bg relative border-b border-[#292E35] bg-[#0B0D10] pt-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 20%, rgba(255,135,61,0.08), transparent 48%), linear-gradient(180deg, rgba(11,13,16,0.6) 0%, #0B0D10 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/65 px-5 py-16 sm:px-10 md:py-24">
          <Crosshair className="absolute -top-[6px] -left-[6px]" accent />
          <Crosshair className="absolute -top-[6px] -right-[6px]" accent />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <PillTag className="mb-6">{eyebrow}</PillTag>
              <h1
                className="font-display font-bold uppercase tracking-[-0.04em] text-[#F5F5F5]"
                style={{
                  fontSize: "clamp(2.5rem, 5.4vw, 4.75rem)",
                  lineHeight: 0.96,
                }}
              >
                {title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A7B0] sm:text-lg">
                {description}
              </p>
              {action && <div className="mt-8">{action}</div>}
            </div>

            {meta && meta.length > 0 && (
              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                {meta.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[3px] border border-[#292E35] bg-[#14181E]/90 p-4"
                  >
                    <p className="tech-label text-[10px] text-[#6E7682]">
                      {item.label}
                    </p>
                    <p className="mt-2 font-display text-sm font-medium text-[#F5F5F5]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
