/**
 * Central site configuration for Cirvix Labs.
 *
 * PLACEHOLDER NOTICE:
 * Replace contact email, phone, location, and social URLs below (and in `.env`)
 * before deploying to production.
 */

export const siteConfig = {
  name: "Cirvix Labs",
  legalName: "Cirvix Labs",
  tagline: "From Concept to Creation.",
  description:
    "Hardware Engineering & Product Development Company. From PCB design and embedded systems to hardware prototyping and manufacturing support, we turn ambitious ideas into engineered reality.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cirvixlabs.com",

  // Contact details
  contact: {
    email: "contact@cirvixlabs.in",
    phoneDisplay: "+91 95610 14589",
    location: "[TO BE CONFIRMED — City, Country]", // [PLACEHOLDER]
    responseTime: "Within 1–2 business days",
  },

  // PLACEHOLDER: Update with live social profile URLs
  socials: {
    linkedin: "https://www.linkedin.com/company/cirvix-labs", // [PLACEHOLDER]
    instagram: "https://www.instagram.com/cirvixlabs", // [PLACEHOLDER]
    youtube: "https://www.youtube.com/@cirvixlabs", // [PLACEHOLDER]
  },

  // WhatsApp configuration (reads from .env.local with live fallback)
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919561014589",
    prefill:
      process.env.NEXT_PUBLIC_WHATSAPP_PREFILL ||
      "Hello Cirvix Labs, I'd like to discuss a hardware project with your team.",
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/work" },
  ] as const,

  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/work" },
    { label: "Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ] as const,
};

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.number.replace(/[^\d]/g, "");
  const text = encodeURIComponent(customMessage || siteConfig.whatsapp.prefill);
  return `https://wa.me/${digits}?text=${text}`;
}
