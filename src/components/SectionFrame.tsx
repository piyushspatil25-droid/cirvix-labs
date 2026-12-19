import React from "react";

interface PillTagProps {
  children: React.ReactNode;
  accentDot?: boolean;
  className?: string;
}

export function PillTag({
  children,
  accentDot = true,
  className = "",
}: PillTagProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {accentDot && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#C87945]"
          aria-hidden="true"
        />
      )}
      <span className="tech-label text-[11px] tracking-[0.16em] text-[#C87945]">
        {children}
      </span>
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        <PillTag className="mb-4">{eyebrow}</PillTag>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F4F2] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-[#A8B0B5] sm:text-[17px]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
