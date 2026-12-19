"use client";

import React, { useEffect, useState } from "react";
import type { ServiceItem } from "@/data/services";
import { ActionButton } from "./ActionButton";

interface ServiceIndexProps {
  services: ServiceItem[];
}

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
    <aside className="hidden lg:col-span-4 lg:block">
      <div className="sticky top-28 space-y-6">
        <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
          <p className="tech-label text-[11px] text-[#6E7682]">
            SERVICE CATEGORIES
          </p>
          <nav aria-label="Services Index" className="mt-4 space-y-1">
            {services.map((service) => {
              const isActive = activeId === service.id;
              return (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className={`flex min-h-[44px] items-center justify-between gap-3 rounded-[3px] border px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "border-[#FF873D]/60 bg-[#FF873D]/10 text-[#F5F5F5]"
                      : "border-transparent text-[#A1A7B0] hover:border-[#292E35] hover:bg-[#0B0D10]/50 hover:text-[#F5F5F5]"
                  }`}
                >
                  <span className="font-medium">{service.title}</span>
                  <span
                    className={`tech-label shrink-0 text-[11px] ${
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

        <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
          <p className="tech-label text-[11px] text-[#FF873D]">
            TECHNICAL ENQUIRY
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
            Share your requirements, block diagram, or target scope to discuss
            how Cirvix Labs can support your development schedule.
          </p>
          <div className="mt-5">
            <ActionButton href="/contact" variant="primary" size="sm">
              Request a Quote
            </ActionButton>
          </div>
        </div>
      </div>
    </aside>
  );
}
