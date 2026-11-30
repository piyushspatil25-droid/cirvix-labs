"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, BookOpen } from "lucide-react";
import {
  resourceCategories,
  type ResourceCategory,
  type ResourceMeta,
} from "@/data/resourcesMeta";

interface ResourcesListProps {
  posts: ResourceMeta[];
}

export function ResourcesList({ posts }: ResourcesListProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ResourceCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter articles by engineering category"
        className="flex flex-wrap gap-2 border-b border-[#292E35] pb-6"
      >
        {resourceCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[44px] cursor-pointer rounded-[3px] border px-3.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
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

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[4px] border border-[#292E35] bg-[#14181E] px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#0B0D10] text-[#FF873D]">
            <BookOpen className="h-5 w-5" />
          </div>
          <p className="tech-label mt-5 text-[#FF873D]">
            ARTICLES COMING SOON
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F5]">
            No Articles Yet in {selectedCategory}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#A1A7B0]">
            New technical notes and tutorials are added via MDX files in{" "}
            <code className="text-[#FF873D]">src/content/resources/</code>.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="mt-6 min-h-[44px] cursor-pointer rounded-[3px] border border-[#292E35] bg-[#0B0D10] px-5 text-xs font-medium uppercase tracking-[0.13em] text-[#F5F5F5] hover:border-[#FF873D]"
          >
            View All Articles
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="tech-card group flex h-full flex-col overflow-hidden"
            >
              <Link
                href={`/resources/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#292E35] bg-[#0B0D10]"
              >
                <Image
                  src={post.thumbnail}
                  alt={post.thumbnailAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-[2px] border border-[#292E35] bg-[#0B0D10]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.13em] text-[#FF873D]">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-4 text-xs text-[#6E7682]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#FF873D]" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#FF873D]" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-3.5 font-display text-xl font-semibold leading-snug text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]">
                    <Link href={`/resources/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#292E35]/70 pt-4">
                  <Link
                    href={`/resources/${post.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors group-hover:text-[#FF873D]"
                  >
                    Read Technical Note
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
