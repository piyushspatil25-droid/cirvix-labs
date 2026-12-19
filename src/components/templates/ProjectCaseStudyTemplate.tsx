import React from "react";
import Image from "next/image";
import type { ProjectEntry } from "@/data/projects";
import { PillTag } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";

interface ProjectCaseStudyTemplateProps {
  project: ProjectEntry;
}

/**
 * Reusable Case Study template for future approved engineering projects.
 * Supports Internal R&D, Prototype, Commercial Project, and Academic Collaboration labels.
 */
export function ProjectCaseStudyTemplate({
  project,
}: ProjectCaseStudyTemplateProps) {
  return (
    <article className="bg-[#0B0E10] pt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3">
            <PillTag>{`${project.category} • ${project.industry}`}</PillTag>
            <span className="tech-label rounded-[2px] border border-[#C87945]/50 bg-[#171C20] px-2.5 py-1 text-[10px] text-[#C87945]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F4F2] sm:text-5xl">
            {project.title}
          </h1>

          {project.images.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.images.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#22292E] bg-[#171C20]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <section className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-7">
                <h2 className="tech-label text-[#C87945]">
                  ENGINEERING PROBLEM
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A8B0B5]">
                  {project.engineeringProblem}
                </p>
              </section>

              <section className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-7">
                <h2 className="tech-label text-[#C87945]">
                  CIRVIX CONTRIBUTION
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A8B0B5]">
                  {project.cirvixContribution}
                </p>
              </section>

              <section className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-7">
                <h2 className="tech-label text-[#C87945]">
                  VERIFIED OUTCOMES
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.verifiedOutcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#A8B0B5]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#C87945]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-6">
                <h2 className="tech-label text-[#F3F4F2]">
                  HARDWARE &amp; FIRMWARE SCOPE
                </h2>
                <ul className="mt-4 space-y-2">
                  {project.hardwareFirmwareScope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#A8B0B5]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#C87945]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-6">
                <h2 className="tech-label text-[#F3F4F2]">TECHNICAL DETAILS</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technicalDetails.map((detail) => (
                    <span
                      key={detail}
                      className="rounded-[2px] border border-[#22292E] bg-[#0B0E10] px-3 py-1.5 text-xs text-[#F3F4F2]"
                    >
                      {detail}
                    </span>
                  ))}
                </div>
              </div>

              {project.confidentialityNote && (
                <div className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-5 text-xs leading-relaxed text-[#A8B0B5]">
                  <p className="tech-label text-[10px] text-[#C87945]">
                    CONFIDENTIALITY NOTE
                  </p>
                  <p className="mt-2">{project.confidentialityNote}</p>
                </div>
              )}

              <ActionButton href="/contact" variant="primary" className="w-full">
                Discuss a Similar Requirement
              </ActionButton>
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
}
