import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Mail, MessageCircle, Linkedin, Instagram, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ActionButton } from "@/components/ActionButton";
import { Crosshair } from "@/components/SectionFrame";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a hardware engineering conversation with Cirvix Labs. Submit a project enquiry for PCB design, embedded systems, hardware prototyping, or manufacturing support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <>
      <PageHero
        eyebrow="CONTACT • ENGINEERING ENQUIRY"
        title={
          <>
            DISCUSS YOUR <span className="text-[#FF873D]">PROJECT.</span>
          </>
        }
        description="Share your hardware concept, technical requirements, or current prototype challenge. Our engineering team reviews every enquiry directly."
        meta={[
          { label: "RESPONSE WINDOW", value: siteConfig.contact.responseTime },
          { label: "CONFIDENTIALITY", value: "NDA Available" },
        ]}
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Info Rail */}
              <aside className="space-y-6 lg:col-span-4">
                {/* Direct Email */}
                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <p className="tech-label text-[11px] text-[#FF873D]">
                    DIRECT EMAIL
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-4 flex min-h-[44px] items-center gap-3 text-base font-medium text-[#F5F5F5] transition-colors hover:text-[#FF873D]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF873D]" />
                    <span className="break-all">{siteConfig.contact.email}</span>
                  </a>
                  <p className="mt-2 text-xs text-[#6E7682]">
                    For technical enquiries, project briefs, and NDA requests.
                  </p>
                </div>

                {/* WhatsApp */}
                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <p className="tech-label text-[11px] text-[#FF873D]">
                    QUICK MESSAGING
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0]">
                    Prefer a direct message for an initial engineering
                    discussion? Connect via WhatsApp.
                  </p>
                  <div className="mt-5">
                    <ActionButton
                      href={whatsAppUrl}
                      external
                      variant="secondary"
                      size="sm"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-3.5 w-3.5 text-[#FF873D]" />
                        Chat on WhatsApp
                      </span>
                    </ActionButton>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <p className="tech-label text-[11px] text-[#6E7682]">
                    SOCIAL CHANNELS
                  </p>
                  <div className="mt-4 space-y-2.5">
                    <a
                      href={siteConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-[3px] border border-[#292E35] bg-[#0B0D10] px-4 text-sm text-[#F5F5F5] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Linkedin className="h-4 w-4 text-[#FF873D]" />
                        LinkedIn
                      </span>
                      <span className="tech-label text-[10px] text-[#6E7682]">
                        CONNECT
                      </span>
                    </a>

                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-[3px] border border-[#292E35] bg-[#0B0D10] px-4 text-sm text-[#F5F5F5] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Instagram className="h-4 w-4 text-[#FF873D]" />
                        Instagram
                      </span>
                      <span className="tech-label text-[10px] text-[#6E7682]">
                        FOLLOW
                      </span>
                    </a>
                  </div>
                </div>

                {/* Confidentiality Note */}
                <div className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6">
                  <div className="flex items-center gap-2.5 text-[#FF873D]">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="tech-label text-[11px]">
                      IP &amp; NDA PROTECTION
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#A1A7B0]">
                    Every technical enquiry is treated confidentially. We are
                    happy to execute a mutual NDA before reviewing proprietary
                    schematics, BOMs, or firmware.
                  </p>
                </div>
              </aside>

              {/* Right Project Enquiry Form */}
              <div className="lg:col-span-8">
                <Suspense
                  fallback={
                    <div className="h-[640px] rounded-[4px] border border-[#292E35] bg-[#14181E] p-8 text-sm text-[#A1A7B0]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
