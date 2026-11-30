import React from "react";
import { ActionButton } from "@/components/ActionButton";
import { PillTag } from "@/components/SectionFrame";

export default function NotFound() {
  return (
    <section className="tech-grid-bg flex min-h-[75vh] items-center justify-center border-b border-[#292E35] bg-[#0B0D10] px-5 pt-20">
      <div className="max-w-lg rounded-[4px] border border-[#292E35] bg-[#14181E]/95 p-8 text-center sm:p-12">
        <PillTag className="mx-auto">ERROR 404 • ROUTE NOT FOUND</PillTag>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5]">
          Signal Path Interrupted.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#A1A7B0]">
          The page you requested does not exist or may have moved. Return to the
          homepage or explore our hardware engineering capabilities.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ActionButton href="/" variant="primary" size="sm">
            Return Home
          </ActionButton>
          <ActionButton href="/services" variant="secondary" size="sm">
            View Services
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
