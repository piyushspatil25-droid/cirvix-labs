import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getAllResources, getResourceBySlug } from "@/lib/resources";
import { Crosshair, PillTag } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";
import { FinalCtaSection } from "@/sections/FinalCtaSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllResources().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getResourceBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/resources/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: post.thumbnail, alt: post.thumbnailAlt }],
    },
  };
}

export default async function ResourceArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getResourceBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="border-b border-[#292E35] bg-[#0B0D10] pt-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-14 sm:px-10 md:py-20">
            <Crosshair className="absolute -top-[6px] -left-[6px]" accent />
            <Crosshair className="absolute -top-[6px] -right-[6px]" accent />

            <div className="mx-auto max-w-3xl">
              <Link
                href="/resources"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A1A7B0] transition-colors hover:text-[#FF873D]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Resources
              </Link>

              <div className="mt-6">
                <PillTag>{post.category}</PillTag>
                <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl sm:leading-[1.06]">
                  {post.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#A1A7B0] sm:text-lg">
                  {post.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[#292E35] py-4 text-xs text-[#A1A7B0]">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-[#FF873D]" />
                    {post.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#FF873D]" />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#FF873D]" />
                    {post.readingTime}
                  </span>
                </div>
              </div>

              <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#292E35] bg-[#14181E]">
                <Image
                  src={post.thumbnail}
                  alt={post.thumbnailAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>

              {/* MDX Content */}
              <div className="prose prose-invert mt-10 max-w-none prose-headings:font-display prose-headings:tracking-[-0.02em] prose-headings:text-[#F5F5F5] prose-p:text-[#A1A7B0] prose-p:leading-relaxed prose-strong:text-[#F5F5F5] prose-li:text-[#A1A7B0] prose-a:text-[#FF873D] prose-code:text-[#FF873D] prose-hr:border-[#292E35]">
                <MDXRemote
                  source={post.content}
                  options={{
                    mdxOptions: {
                      remarkPlugins: [remarkGfm],
                    },
                  }}
                />
              </div>

              <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                <div>
                  <p className="tech-label text-[11px] text-[#FF873D]">
                    NEED ENGINEERING SUPPORT?
                  </p>
                  <p className="mt-2 text-sm text-[#A1A7B0]">
                    Working through a similar hardware design challenge? Reach
                    out to our engineering team.
                  </p>
                </div>
                <ActionButton href="/contact" variant="primary" size="sm">
                  Discuss Your Project
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
