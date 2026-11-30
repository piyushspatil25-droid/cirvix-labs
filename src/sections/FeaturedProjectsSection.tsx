import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AlertCircle } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Crosshair, SectionHeader } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";

export function FeaturedProjectsSection() {
  const hasPlaceholder = projectsData.some((p) => p.isPlaceholder);

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="relative border-b border-[#292E35] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/60 px-5 py-20 sm:px-10 md:py-28 lg:py-36">
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <Reveal>
            <SectionHeader
              eyebrow="FEATURED PROJECTS • PORTFOLIO"
              title={
                <span id="featured-projects-heading">
                  Built With Engineering{" "}
                  <span className="text-[#FF873D]">Precision.</span>
                </span>
              }
              description="Selected hardware architecture, PCB development, and prototyping builds. Case studies are published only for verified, client-approved work."
              action={
                <ActionButton href="/work" variant="secondary" size="sm">
                  View All Work
                </ActionButton>
              }
            />
          </Reveal>

          {hasPlaceholder && (
            <div className="mt-8 flex items-start gap-3 rounded-[3px] border border-[#FF873D]/35 bg-[#FF873D]/[0.06] px-4 py-3 text-xs leading-relaxed text-[#A1A7B0]">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF873D]"
                aria-hidden="true"
              />
              <p>
                <span className="font-medium text-[#F5F5F5]">
                  Portfolio Template Preview:
                </span>{" "}
                The entries below are clearly marked placeholders demonstrating
                project layout structure. Replace them in{" "}
                <code className="text-[#FF873D]">src/data/projects.ts</code>{" "}
                with verified Cirvix Labs builds before launch.
              </p>
            </div>
          )}

          {projectsData.length === 0 ? (
            <div className="mt-12 rounded-[4px] border border-[#292E35] bg-[#14181E] p-10 text-center">
              <p className="tech-label text-[#FF873D]">PORTFOLIO IN PROGRESS</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F5]">
                Verified Case Studies Publishing Soon
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm text-[#A1A7B0]">
                We only publish authentic, approved engineering case studies.
                Reach out directly to discuss relevant hardware capabilities
                under NDA.
              </p>
              <div className="mt-6">
                <ActionButton href="/contact" variant="primary" size="sm">
                  Request Capabilities Brief
                </ActionButton>
              </div>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {projectsData.slice(0, 3).map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.08}>
                  <article className="tech-card group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#292E35] bg-[#0B0D10]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14181E] via-transparent to-transparent opacity-70" />
                      {project.isPlaceholder && (
                        <span className="absolute top-3 left-3 rounded-[2px] border border-[#FF873D]/60 bg-[#0B0D10]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#FF873D]">
                          Placeholder Entry
                        </span>
                      )}
                      <span className="absolute right-3 bottom-3 rounded-[2px] border border-[#292E35] bg-[#0B0D10]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#A1A7B0]">
                        {project.industry}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="tech-label text-[11px] text-[#FF873D]">
                          {project.category}
                        </p>
                        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#F5F5F5]">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[2px] border border-[#292E35] bg-[#0B0D10] px-2.5 py-1 text-[11px] text-[#A1A7B0]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#292E35]/70 pt-4">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]"
                        >
                          View Project
                          <ArrowUpRight className="h-4 w-4 text-[#FF873D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
