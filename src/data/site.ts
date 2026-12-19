/**
 * Central site configuration for Cirvix Labs.
 * Verified company information only — no invented addresses, founding dates, or links.
 */

export const siteConfig = {
  name: "Cirvix Labs",
  legalName: "Cirvix Labs",
  positioning: "Product Development & Electronics Engineering Startup",
  descriptor: "ELECTRONICS PRODUCT ENGINEERING & MANUFACTURING SOLUTIONS",
  tagline: "Engineering Electronics. Enabling Innovation.",
  description:
    "Cirvix Labs is a product development and electronics engineering startup in Pune, India — delivering PCB design, embedded systems, electronics development, prototyping, and manufacturing solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cirvixlabs.in",

  contact: {
    officialEmail: "Piyush.patil@cirvixlabs.in",
    salesEmail: "sales@cirvixlabs.in",
    phoneDisplay: "+91 95610 14589",
    phoneHref: "+919561014589",
    location: "Pune, Maharashtra, India",
  },

  socials: {
    instagram: "https://www.instagram.com/cirvixlabs/",
    // LinkedIn not currently available — omitted intentionally
  },

  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919561014589",
    prefill:
      process.env.NEXT_PUBLIC_WHATSAPP_PREFILL ||
      "Hello Cirvix Labs, I would like to discuss an electronics engineering project.",
  },

  /**
   * Public navigation only.
   * Products & Solutions, Projects, and Resources remain hidden until approved content is ready.
   */
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
  ] as const,

  footerNavLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Request a Quote", href: "/contact" },
  ] as const,
};

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.number.replace(/[^\d]/g, "");
  const text = encodeURIComponent(customMessage || siteConfig.whatsapp.prefill);
  return `https://wa.me/${digits}?text=${text}`;
}
