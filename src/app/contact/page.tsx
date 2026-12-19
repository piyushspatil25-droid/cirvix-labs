import type { Metadata } from "next";
import React, { Suspense } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ActionButton } from "@/components/ActionButton";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact Cirvix Labs in Pune, India to request a quote for PCB design, embedded systems, electronics development, prototyping, or manufacturing solutions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <>
      <PageHero
        eyebrow="CONTACT & RFQ"
        title="Request a Quote"
        description="Tell us what you are building and where you need engineering support. Share your requirements below or reach our team directly."
      />

      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Direct Contact Channels */}
              <aside className="space-y-5 lg:col-span-4">
                <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                  <p className="tech-label text-[11px] text-[#FF873D]">
                    SALES &amp; PROJECT ENQUIRIES
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.salesEmail}`}
                    className="mt-4 flex min-h-[44px] items-center gap-3 text-base font-medium text-[#F5F5F5] transition-colors hover:text-[#FF873D]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF873D]" />
                    <span className="break-all">
                      {siteConfig.contact.salesEmail}
                    </span>
                  </a>

                  <div className="mt-4 border-t border-[#292E35] pt-4">
                    <p className="tech-label text-[10px] text-[#6E7682]">
                      OFFICIAL BUSINESS EMAIL
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.officialEmail}`}
                      className="mt-2 flex min-h-[36px] items-center gap-3 text-sm text-[#A1A7B0] transition-colors hover:text-[#F5F5F5]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#6E7682]" />
                      <span className="break-all">
                        {siteConfig.contact.officialEmail}
                      </span>
                    </a>
                  </div>
                </div>

                <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                  <p className="tech-label text-[11px] text-[#FF873D]">
                    PHONE &amp; WHATSAPP
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="mt-4 flex min-h-[40px] items-center gap-3 text-base font-medium text-[#F5F5F5] transition-colors hover:text-[#FF873D]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#FF873D]" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A7B0]">
                    Connect directly on WhatsApp for quick initial discussions.
                  </p>
                  <div className="mt-4">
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

                <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                  <p className="tech-label text-[11px] text-[#6E7682]">
                    LOCATION &amp; SOCIAL
                  </p>
                  <p className="mt-4 flex items-center gap-3 text-sm text-[#F5F5F5]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#FF873D]" />
                    <span>{siteConfig.contact.location}</span>
                  </p>
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex min-h-[44px] items-center justify-between rounded-[3px] border border-[#292E35] bg-[#0B0D10] px-4 text-sm text-[#F5F5F5] transition-colors hover:border-[#FF873D] hover:text-[#FF873D]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Instagram className="h-4 w-4 text-[#FF873D]" />
                      Instagram
                    </span>
                    <span className="tech-label text-[10px] text-[#6E7682]">
                      @CIRVIXLABS
                    </span>
                  </a>
                </div>

                <div className="rounded-[4px] border border-[#292E35] bg-[#151A22] p-6">
                  <div className="flex items-center gap-2.5 text-[#FF873D]">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="tech-label text-[11px]">
                      CONFIDENTIALITY
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#A1A7B0]">
                    Technical enquiries and uploaded documents are handled
                    confidentially. Select the NDA option in the form if you
                    require a mutual NDA prior to sharing detailed schematics.
                  </p>
                </div>
              </aside>

              {/* Right 12-Field RFQ Form */}
              <div className="lg:col-span-8">
                <Suspense
                  fallback={
                    <div className="h-[640px] rounded-[4px] border border-[#292E35] bg-[#151A22] p-8 text-sm text-[#A1A7B0]">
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
