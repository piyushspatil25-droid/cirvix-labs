import React from "react";

interface CrosshairProps {
  className?: string;
  accent?: boolean;
}

export function Crosshair({ className = "", accent = false }: CrosshairProps) {
  return (
    <span
      aria-hidden="true"
      className={`crosshair ${accent ? "crosshair-accent" : ""} ${className}`}
    />
  );
}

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
    <div
      className={`inline-flex items-center gap-2.5 rounded-[3px] border border-[#292E35] bg-[#14181E]/85 px-3.5 py-2 backdrop-blur-sm ${className}`}
    >
      {accentDot && (
        <span
          className="h-1.5 w-1.5 rounded-[1px] bg-[#FF873D]"
          aria-hidden="true"
        />
      )}
      <span className="tech-label text-[11px] tracking-[0.16em] text-[#A1A7B0]">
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
        <PillTag className="mb-5">{eyebrow}</PillTag>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-[#A1A7B0] sm:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
