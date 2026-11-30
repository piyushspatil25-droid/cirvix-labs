"use client";

import React, { useEffect, useState } from "react";
import type { ServiceItem } from "@/data/services";
import { ActionButton } from "./ActionButton";

interface ServiceIndexProps {
  services: ServiceItem[];
}

/**
 * Sticky desktop side navigation index for the Services page.
 * Highlights the active service section smoothly as the user scrolls.
 */
export function ServiceIndex({ services }: ServiceIndexProps) {
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    services.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [services]);

  return (
    <aside className="hidden lg:block lg:col-span-4">
      <div className="sticky top-28 space-y-6">
        <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
          <p className="tech-label text-[11px] text-[#6E7682]">
            CAPABILITY INDEX
          </p>
          <nav aria-label="Services Index" className="mt-4 space-y-1">
            {services.map((service) => {
              const isActive = activeId === service.id;
              return (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className={`flex min-h-[44px] items-center justify-between rounded-[3px] border px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "border-[#FF873D]/60 bg-[#FF873D]/10 text-[#F5F5F5]"
                      : "border-transparent text-[#A1A7B0] hover:border-[#292E35] hover:bg-[#0B0D10]/60 hover:text-[#F5F5F5]"
                  }`}
                >
                  <span className="font-medium">{service.title}</span>
                  <span
                    className={`tech-label text-[11px] ${
                      isActive ? "text-[#FF873D]" : "text-[#6E7682]"
                    }`}
                  >
                    {service.number}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
          <p className="tech-label text-[11px] text-[#FF873D]">
            TECHNICAL CONSULTATION
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
            Unsure which engineering phase fits your current hardware maturity?
            Share your requirements and we&apos;ll help define the scope.
          </p>
          <div className="mt-5">
            <ActionButton href="/contact" variant="primary" size="sm">
              Discuss Your Project
            </ActionButton>
          </div>
        </div>
      </div>
    </aside>
  );
}
