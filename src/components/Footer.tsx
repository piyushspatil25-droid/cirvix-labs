import React from "react";
import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { CirvixLogo } from "./BrandLogo";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#22292E] bg-[#080A0C]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
            {/* Brand Column */}
            <div className="md:col-span-5 lg:col-span-4">
              <Link
                href="/"
                className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87945]"
                aria-label="Cirvix Labs Home"
              >
                <CirvixLogo size="md" />
              </Link>

              <p className="tech-label mt-5 text-[10px] leading-relaxed text-[#C87945]">
                {siteConfig.descriptor}
              </p>

              <p className="mt-3 font-display text-base font-medium text-[#F3F4F2]">
                {siteConfig.tagline}
              </p>

              <p className="mt-4 flex items-center gap-2 text-sm text-[#A8B0B5]">
                <MapPin className="h-4 w-4 shrink-0 text-[#C87945]" />
                <span>{siteConfig.contact.location}</span>
              </p>

              {/* Verified Social Channels Only (Instagram) */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cirvix Labs on Instagram"
                  className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-[#22292E] bg-[#171C20] px-3.5 text-xs font-medium uppercase tracking-[0.1em] text-[#A8B0B5] transition-colors hover:border-[#C87945] hover:text-[#F3F4F2]"
                >
                  <Instagram className="h-4 w-4 text-[#C87945]" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-3 lg:col-span-2">
              <h2 className="tech-label text-[#F3F4F2]">Navigation</h2>
              <ul className="mt-5 space-y-2.5">
                {siteConfig.footerNavLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[32px] items-center text-sm text-[#A8B0B5] transition-colors hover:text-[#C87945]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="md:col-span-4 lg:col-span-3">
              <h2 className="tech-label text-[#F3F4F2]">Services</h2>
              <ul className="mt-5 space-y-2.5">
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex min-h-[32px] items-center text-sm text-[#A8B0B5] transition-colors hover:text-[#C87945]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-12 lg:col-span-3">
              <h2 className="tech-label text-[#F3F4F2]">Contact</h2>
              <div className="mt-5 space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.contact.salesEmail}`}
                  className="flex min-h-[36px] items-center gap-2.5 text-[#A8B0B5] transition-colors hover:text-[#F3F4F2]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C87945]" />
                  <span className="break-all">
                    {siteConfig.contact.salesEmail}
                  </span>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.officialEmail}`}
                  className="flex min-h-[36px] items-center gap-2.5 text-[#A8B0B5] transition-colors hover:text-[#F3F4F2]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#768087]" />
                  <span className="break-all">
                    {siteConfig.contact.officialEmail}
                  </span>
                </a>

                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="flex min-h-[36px] items-center gap-2.5 text-[#A8B0B5] transition-colors hover:text-[#F3F4F2]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C87945]" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-14 flex flex-col gap-4 border-t border-[#22292E] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#768087]">
              © {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.12em] text-[#A8B0B5] transition-colors hover:text-[#F3F4F2]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.12em] text-[#A8B0B5] transition-colors hover:text-[#F3F4F2]"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
