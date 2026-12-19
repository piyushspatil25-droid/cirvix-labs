import React from "react";
import Image from "next/image";
import { FileDown } from "lucide-react";
import type { ProductEntry } from "@/data/products";
import { PillTag } from "@/components/SectionFrame";
import { ActionButton } from "@/components/ActionButton";

interface ProductTemplateProps {
  product: ProductEntry;
}

/**
 * Reusable Products & Solutions page template for future approved hardware products.
 * Not mounted on any public route until product content is approved.
 */
export function ProductTemplate({ product }: ProductTemplateProps) {
  return (
    <article className="bg-[#0B0D10] pt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3">
            <PillTag>{product.category}</PillTag>
            <span className="tech-label rounded-[2px] border border-[#292E35] bg-[#151A22] px-2.5 py-1 text-[10px] text-[#A1A7B0]">
              {product.developmentStatus}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A1A7B0] sm:text-lg">
            {product.overview}
          </p>

          {product.photos.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {product.photos.map((photo) => (
                <div
                  key={photo.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#292E35] bg-[#151A22]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <section className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-7">
                <h2 className="tech-label text-[#FF873D]">KEY FEATURES</h2>
                <ul className="mt-4 space-y-2.5">
                  {product.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#A1A7B0]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-7">
                <h2 className="tech-label text-[#FF873D]">
                  TECHNICAL SPECIFICATIONS
                </h2>
                <dl className="mt-4 divide-y divide-[#292E35]">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.parameter}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3"
                    >
                      <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[#6E7682]">
                        {spec.parameter}
                      </dt>
                      <dd className="text-sm text-[#F5F5F5] sm:col-span-2">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                <h2 className="tech-label text-[#FF873D]">INTERFACES</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.interfaces.map((iface) => (
                    <span
                      key={iface}
                      className="rounded-[2px] border border-[#292E35] bg-[#0B0D10] px-3 py-1.5 text-xs text-[#F5F5F5]"
                    >
                      {iface}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                <h2 className="tech-label text-[#FF873D]">APPLICATIONS</h2>
                <ul className="mt-4 space-y-2">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-2.5 text-sm text-[#A1A7B0]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#FF873D]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                {product.datasheetUrl && (
                  <a
                    href={product.datasheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] border border-[#292E35] bg-[#0B0D10] px-4 text-xs font-medium uppercase tracking-[0.12em] text-[#F5F5F5] hover:border-[#FF873D]"
                  >
                    <FileDown className="h-4 w-4 text-[#FF873D]" />
                    Download Datasheet
                  </a>
                )}
                <ActionButton
                  href={`/contact?service=${encodeURIComponent(
                    "Product Development"
                  )}`}
                  variant="primary"
                  className="w-full"
                >
                  Request Product Information
                </ActionButton>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
}
