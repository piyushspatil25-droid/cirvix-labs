import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the Cirvix Labs website and enquiry channels.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL • TERMS"
        title="Terms & Conditions"
        description="General terms governing access to the Cirvix Labs website and project enquiry channels."
      />

      <section className="bg-[#10141A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="py-16 md:py-24">
            <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
              <div className="rounded-[3px] border border-[#FF873D]/40 bg-[#151A22] p-4 text-xs text-[#F5F5F5]">
                <strong className="text-[#FF873D]">Draft for Review:</strong>{" "}
                No unverified registration numbers, office address, or
                jurisdiction clauses have been invented. Please review with
                legal counsel before formal publication.
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  1. Website Information
                </h2>
                <p className="mt-3">
                  Content published on cirvixlabs.in provides general
                  information about Cirvix Labs engineering capabilities and
                  does not constitute a binding commercial offer or warranty.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  2. Commercial Engagements
                </h2>
                <p className="mt-3">
                  All electronics engineering, PCB design, embedded development,
                  prototyping, and manufacturing support engagements are
                  governed by a separate written quotation, Statement of Work
                  (SOW), and applicable confidentiality agreement agreed by both
                  parties.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  3. Intellectual Property
                </h2>
                <p className="mt-3">
                  The Cirvix Labs name, brand identity, and original website
                  content belong to Cirvix Labs. Intellectual property ownership
                  for client deliverables is defined explicitly in each executed
                  project agreement.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F5]">
                  4. Contact
                </h2>
                <p className="mt-3">
                  Questions regarding these terms may be directed to{" "}
                  <a
                    href={`mailto:${siteConfig.contact.officialEmail}`}
                    className="text-[#FF873D] underline underline-offset-4"
                  >
                    {siteConfig.contact.officialEmail}
                  </a>{" "}
                  ({siteConfig.contact.location}).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
