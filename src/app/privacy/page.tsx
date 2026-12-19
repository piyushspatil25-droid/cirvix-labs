import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Cirvix Labs describing how enquiry information and uploaded files are handled.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL • PRIVACY"
        title="Privacy Policy"
        description="How Cirvix Labs collects, uses, and protects information submitted through our website and quotation enquiry forms."
      />

      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
              <div className="rounded-[3px] border border-[#FF873D]/40 bg-[#151A22] p-4 text-xs text-[#F5F5F5]">
                <strong className="text-[#FF873D]">Draft for Review:</strong>{" "}
                No legal entity registration number or street office address has
                been added. Please review with legal counsel and confirm final
                wording before formal publication.
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  1. Information Collected
                </h2>
                <p className="mt-3">
                  When you submit a quotation or project enquiry on
                  cirvixlabs.in, we collect the details you provide—such as your
                  name, organisation, business email, phone number, enquiry
                  type, project description, optional quantity, timeline, budget
                  range, NDA preference, and any optional file attachment.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  2. Purpose of Processing
                </h2>
                <p className="mt-3">
                  Submitted information is used solely to review your technical
                  requirements, communicate with you regarding potential
                  engineering or manufacturing scope, and coordinate mutual
                  confidentiality agreements where requested. We do not sell or
                  trade your contact information or project files.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  3. Technical Files &amp; Confidentiality
                </h2>
                <p className="mt-3">
                  Attachments uploaded through our enquiry form are used only
                  for initial technical evaluation. For sensitive designs,
                  please check the NDA request option before sharing proprietary
                  schematics, Bills of Materials, or firmware.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  4. Contact
                </h2>
                <p className="mt-3">
                  Cirvix Labs — {siteConfig.contact.location}. For privacy
                  requests, contact{" "}
                  <a
                    href={`mailto:${siteConfig.contact.officialEmail}`}
                    className="text-[#FF873D] underline underline-offset-4"
                  >
                    {siteConfig.contact.officialEmail}
                  </a>{" "}
                  or{" "}
                  <a
                    href={`mailto:${siteConfig.contact.salesEmail}`}
                    className="text-[#FF873D] underline underline-offset-4"
                  >
                    {siteConfig.contact.salesEmail}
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
