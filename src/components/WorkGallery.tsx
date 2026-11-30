"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AlertCircle, Layers } from "lucide-react";
import {
  projectCategories,
  type ProjectCategory,
  type ProjectEntry,
} from "@/data/projects";
import { ActionButton } from "./ActionButton";

interface WorkGalleryProps {
  projects: ProjectEntry[];
}

export function WorkGallery({ projects }: WorkGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const hasPlaceholders = filtered.some((p) => p.isPlaceholder);

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2 border-b border-[#292E35] pb-6"
      >
        {projectCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[44px] cursor-pointer rounded-[3px] border px-4 text-xs font-medium uppercase tracking-[0.13em] transition-colors ${
                isActive
                  ? "border-[#FF873D] bg-[#FF873D] text-[#0B0D10]"
                  : "border-[#292E35] bg-[#14181E] text-[#A1A7B0] hover:border-[#FF873D]/60 hover:text-[#F5F5F5]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Placeholder disclosure notice */}
      {hasPlaceholders && (
        <div className="mt-6 flex items-start gap-3 rounded-[3px] border border-[#FF873D]/35 bg-[#FF873D]/[0.06] px-4 py-3 text-xs leading-relaxed text-[#A1A7B0]">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF873D]"
            aria-hidden="true"
          />
          <p>
            <span className="font-medium text-[#F5F5F5]">
              Placeholder Entries Active:
            </span>{" "}
            Cirvix Labs only publishes genuine, approved hardware builds. The
            placeholder cards below demonstrate case-study formatting and should
            be replaced in{" "}
            <code className="text-[#FF873D]">src/data/projects.ts</code> prior
            to production launch.
          </p>
        </div>
      )}

      {/* Gallery Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[4px] border border-[#292E35] bg-[#14181E] px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#0B0D10] text-[#FF873D]">
            <Layers className="h-5 w-5" />
          </div>
          <p className="tech-label mt-5 text-[#FF873D]">
            NO PUBLISHED CASE STUDIES IN THIS CATEGORY
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F5]">
            Genuine Hardware Case Studies Coming Soon
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#A1A7B0]">
            Many hardware development projects are protected by client NDAs.
            Contact our engineering team to discuss relevant capabilities for
            your requirements.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {selectedCategory !== "All" && (
              <ActionButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setSelectedCategory("All")}
              >
                Show All Categories
              </ActionButton>
            )}
            <ActionButton href="/contact" variant="primary" size="sm">
              Discuss Your Project
            </ActionButton>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="tech-card group flex h-full flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#292E35] bg-[#0B0D10]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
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
                  <h2 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#F5F5F5]">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-[#292E35] bg-[#0B0D10] px-2.5 py-1 text-[11px] text-[#A1A7B0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#292E35]/70 pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4 text-[#FF873D]" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
