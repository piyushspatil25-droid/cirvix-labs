import React from "react";
import Link from "next/link";
import { Linkedin, Instagram, Youtube, Mail, ArrowUpRight } from "lucide-react";
import { CirvixLogo } from "./BrandLogo";
import { Crosshair } from "./SectionFrame";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#292E35] bg-[#0B0D10]">
      {/* Subtle corner registration marks */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative border-x border-[#292E35]/60 px-6 py-16 sm:px-10 lg:py-20">
          <Crosshair className="absolute -top-[6px] -left-[6px]" />
          <Crosshair className="absolute -top-[6px] -right-[6px]" />

          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
            {/* Brand column */}
            <div className="md:col-span-5 lg:col-span-4">
              <Link
                href="/"
                className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF873D]"
                aria-label="Cirvix Labs Home"
              >
                <CirvixLogo showTagline size="md" />
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#A1A7B0]">
                Hardware engineering and product development built from first
                principles—spanning PCB design, embedded systems, functional
                prototyping, and manufacturing readiness.
              </p>

              {/* Social Links */}
              <div className="mt-7 flex items-center gap-2.5">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cirvix Labs on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#14181E] text-[#A1A7B0] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cirvix Labs on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#14181E] text-[#A1A7B0] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cirvix Labs on YouTube"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#14181E] text-[#A1A7B0] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 lg:col-span-2 lg:col-start-6">
              <h2 className="tech-label text-[#F5F5F5]">Quick Links</h2>
              <ul className="mt-5 space-y-2.5">
                {siteConfig.footerQuickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[32px] items-center text-sm text-[#A1A7B0] transition-colors hover:text-[#FF873D]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-4 lg:col-span-3">
              <h2 className="tech-label text-[#F5F5F5]">Services</h2>
              <ul className="mt-5 space-y-2.5">
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex min-h-[32px] items-center text-sm text-[#A1A7B0] transition-colors hover:text-[#FF873D]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-12 lg:col-span-3">
              <h2 className="tech-label text-[#F5F5F5]">Engineering Desk</h2>
              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group flex items-center gap-3 rounded-[3px] border border-[#292E35] bg-[#14181E] px-4 py-3 text-sm text-[#F5F5F5] transition-colors hover:border-[#FF873D]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FF873D]" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
                <p className="text-xs leading-relaxed text-[#6E7682]">
                  Have a hardware specification or concept ready? Submit a
                  project enquiry for a direct technical review.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FF873D] transition-colors hover:text-[#FF9A5C]"
                >
                  Start Project Enquiry
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-14 flex flex-col gap-4 border-t border-[#292E35] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#6E7682]">
              © {year} {siteConfig.legalName}. All rights reserved.{" "}
              <span className="text-[#A1A7B0]">From Concept to Creation</span>
              <span className="text-[#FF873D]">.</span>
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.12em] text-[#A1A7B0] transition-colors hover:text-[#F5F5F5]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.12em] text-[#A1A7B0] transition-colors hover:text-[#F5F5F5]"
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
