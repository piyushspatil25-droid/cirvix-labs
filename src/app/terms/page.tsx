import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { Crosshair } from "@/components/SectionFrame";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the Cirvix Labs website and engineering enquiry services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL • WEBSITE TERMS"
        title={
          <>
            TERMS &amp; <span className="text-[#FF873D]">CONDITIONS.</span>
          </>
        }
        description="Terms governing access to the Cirvix Labs website, technical publications, and project enquiry channels."
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
              <div className="rounded-[3px] border border-[#FF873D]/40 bg-[#FF873D]/[0.06] p-4 text-xs text-[#F5F5F5]">
                <strong className="text-[#FF873D]">[TO BE CONFIRMED]:</strong>{" "}
                Have legal counsel finalize governing law, jurisdiction, and
                entity registration details prior to launch.
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  1. General Information
                </h2>
                <p className="mt-3">
                  Content published on this website—including service
                  descriptions, engineering notes, and technical tutorials—is
                  provided for general informational purposes only and does not
                  constitute a binding commercial quotation or formal design
                  warranty.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  2. Project Engagements &amp; Agreements
                </h2>
                <p className="mt-3">
                  All hardware engineering, PCB design, embedded development,
                  prototyping, and manufacturing support engagements are
                  governed strictly by a separate written Statement of Work
                  (SOW), Master Services Agreement (MSA), and Mutual NDA signed
                  by both parties.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  3. Intellectual Property
                </h2>
                <p className="mt-3">
                  The Cirvix Labs name, geometric logo mark, website design, and
                  original technical articles remain the intellectual property
                  of Cirvix Labs. Client project intellectual property ownership
                  and deliverable transfer terms are defined in each executed
                  project contract.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  4. Acceptable Use
                </h2>
                <p className="mt-3">
                  You agree not to submit malicious files, automated spam, or
                  unlawful content through our contact forms or attempt to
                  disrupt website infrastructure.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  5. Contact
                </h2>
                <p className="mt-3">
                  Questions regarding these Terms &amp; Conditions may be
                  directed to{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-[#FF873D] underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
