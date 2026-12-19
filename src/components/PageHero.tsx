import React from "react";
import { PillTag } from "./SectionFrame";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  action?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  action,
}: PageHeroProps) {
  return (
    <section className="relative border-b border-[#22292E] bg-[#0B0E10] pt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-16 md:py-24">
          <div className="max-w-3xl">
            <PillTag className="mb-5">{eyebrow}</PillTag>
            <h1
              className="font-display font-semibold tracking-[-0.035em] text-[#F3F4F2]"
              style={{
                fontSize: "clamp(2.25rem, 4.8vw, 4rem)",
                lineHeight: 1.05,
              }}
            >
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A8B0B5] sm:text-lg">
              {description}
            </p>
            {action && <div className="mt-8">{action}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
