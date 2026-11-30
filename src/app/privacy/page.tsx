import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { Crosshair } from "@/components/SectionFrame";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Cirvix Labs — how we collect, handle, and protect project enquiry information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL • DATA PROTECTION"
        title={
          <>
            PRIVACY <span className="text-[#FF873D]">POLICY.</span>
          </>
        }
        description="How Cirvix Labs collects, uses, and safeguards information submitted through our website and project enquiry forms."
      />

      <section className="border-b border-[#292E35] bg-[#0B0D10]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="relative border-x border-[#292E35]/60 px-5 py-16 sm:px-10 md:py-24">
            <Crosshair className="absolute -top-[6px] -left-[6px]" />
            <Crosshair className="absolute -top-[6px] -right-[6px]" />

            <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
              <div className="rounded-[3px] border border-[#FF873D]/40 bg-[#FF873D]/[0.06] p-4 text-xs text-[#F5F5F5]">
                <strong className="text-[#FF873D]">[TO BE CONFIRMED]:</strong>{" "}
                Have legal counsel review this policy and update jurisdiction
                details, registered legal entity address, and effective date
                before public launch.
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  1. Information We Collect
                </h2>
                <p className="mt-3">
                  When you submit a project enquiry on the Cirvix Labs website,
                  we collect the information you voluntarily provide—including
                  your full name, company or organization name, email address,
                  contact number, selected service, project description, project
                  stage, expected requirements, and any optional technical file
                  attachment you choose to upload.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  2. How We Use Submitted Information
                </h2>
                <p className="mt-3">
                  We use your information exclusively to evaluate your hardware
                  engineering enquiry, communicate with you regarding potential
                  project scope, and prepare technical proposals or NDA
                  documentation. We do not sell, rent, or trade your contact
                  details or project files to third parties.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  3. Confidentiality of Technical Files
                </h2>
                <p className="mt-3">
                  Files attached through the enquiry form are transmitted solely
                  for initial technical review. For highly sensitive designs,
                  please request a mutual Non-Disclosure Agreement (NDA) prior
                  to sharing proprietary schematics, Gerber files, or firmware.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  4. Analytics &amp; Cookies
                </h2>
                <p className="mt-3">
                  When enabled, this website uses Google Analytics 4 with IP
                  anonymization to measure aggregate site performance and page
                  traffic. You may disable cookies or analytics scripts through
                  your browser preferences at any time.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  5. Contact Regarding Privacy
                </h2>
                <p className="mt-3">
                  To request access to, correction of, or deletion of your
                  submitted enquiry records, contact us at{" "}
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
