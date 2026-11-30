import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ActionButton } from "@/components/ActionButton";
import { Crosshair, PillTag } from "@/components/SectionFrame";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <article className="border-b border-[#292E35] bg-[#0B0D10] pt-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-14 sm:px-10 md:py-20">
            <Crosshair className="absolute -top-[6px] -left-[6px]" accent />
            <Crosshair className="absolute -top-[6px] -right-[6px]" accent />

            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A1A7B0] transition-colors hover:text-[#FF873D]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Our Work
            </Link>

            {project.isPlaceholder && (
              <div className="mt-6 flex items-start gap-3 rounded-[3px] border border-[#FF873D]/45 bg-[#FF873D]/[0.08] p-4 text-xs leading-relaxed text-[#F5F5F5]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF873D]" />
                <div>
                  <span className="font-semibold uppercase tracking-[0.1em] text-[#FF873D]">
                    {project.statusNote}
                  </span>
                  <p className="mt-1 text-[#A1A7B0]">
                    This page is a structured case-study template. Update{" "}
                    <code className="text-[#FF873D]">src/data/projects.ts</code>{" "}
                    with factual project details and real hardware imagery
                    before publishing.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8">
              <PillTag>{`${project.category} • ${project.industry}`}</PillTag>
              <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A1A7B0] sm:text-lg">
                {project.shortDescription}
              </p>
            </div>

            {/* Metadata strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#292E35] py-6 md:grid-cols-4">
              <div>
                <p className="tech-label text-[10px] text-[#6E7682]">
                  INDUSTRY
                </p>
                <p className="mt-2 font-display text-sm font-medium text-[#F5F5F5]">
                  {project.industry}
                </p>
              </div>
              <div>
                <p className="tech-label text-[10px] text-[#6E7682]">
                  CATEGORY
                </p>
                <p className="mt-2 font-display text-sm font-medium text-[#F5F5F5]">
                  {project.category}
                </p>
              </div>
              <div>
                <p className="tech-label text-[10px] text-[#6E7682]">YEAR</p>
                <p className="mt-2 font-display text-sm font-medium text-[#F5F5F5]">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="tech-label text-[10px] text-[#6E7682]">STATUS</p>
                <p className="mt-2 font-display text-sm font-medium text-[#FF873D]">
                  {project.isPlaceholder ? "Template Placeholder" : "Published"}
                </p>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#292E35] bg-[#14181E]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>

            {/* Case study body: Challenge / Approach / Technologies / Outcome */}
            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-10 lg:col-span-8">
                <section className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-7">
                  <p className="tech-label text-[#FF873D]">01 / CHALLENGE</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F5]">
                    Engineering Challenge
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#A1A7B0]">
                    {project.challenge}
                  </p>
                </section>

                <section className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-7">
                  <p className="tech-label text-[#FF873D]">02 / APPROACH</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F5]">
                    Technical Approach &amp; Architecture
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#A1A7B0]">
                    {project.approach}
                  </p>
                </section>

                <section className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-7">
                  <p className="tech-label text-[#FF873D]">03 / OUTCOME</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F5F5]">
                    Outcome &amp; Verification
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#A1A7B0]">
                    {project.outcome}
                  </p>
                </section>
              </div>

              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <h2 className="tech-label text-[11px] text-[#FF873D]">
                    TECHNOLOGIES
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-[#292E35] bg-[#0B0D10] px-3 py-1.5 text-xs text-[#F5F5F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <h2 className="tech-label text-[11px] text-[#F5F5F5]">
                    DELIVERABLES
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A1A7B0]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <p className="tech-label text-[11px] text-[#FF873D]">
                    SIMILAR REQUIREMENT?
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
                    Building a custom hardware system in this domain? Share your
                    technical brief with our engineers.
                  </p>
                  <div className="mt-5">
                    <ActionButton href="/contact" variant="primary" size="sm">
                      Start a Project
                    </ActionButton>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
