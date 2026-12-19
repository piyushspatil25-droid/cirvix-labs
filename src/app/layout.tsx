import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Analytics } from "@/components/Analytics";
import { MotionProvider } from "@/components/MotionProvider";
import { siteConfig } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0E10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Cirvix Labs — Electronics Product Engineering & Manufacturing Solutions",
    template: "%s | Cirvix Labs",
  },
  description: siteConfig.description,
  keywords: [
    "Electronics product development India",
    "PCB design services India",
    "Embedded systems development",
    "Electronics engineering services",
    "Industrial electronics development",
    "Custom controller PCB design",
    "Product prototyping and engineering",
    "Electronics manufacturing solutions",
    "Cirvix Labs Pune",
  ],
  authors: [{ name: "Cirvix Labs" }],
  creator: "Cirvix Labs",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Cirvix Labs — Engineering Electronics. Enabling Innovation.",
    description: siteConfig.description,
    images: [
      {
        url: "/images/about-workstation.jpg",
        width: 1200,
        height: 630,
        alt: "Cirvix Labs — Electronics Product Engineering & Manufacturing Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cirvix Labs — Engineering Electronics. Enabling Innovation.",
    description: siteConfig.description,
    images: ["/images/about-workstation.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.contact.salesEmail,
    telephone: siteConfig.contact.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.contact.salesEmail,
        telephone: siteConfig.contact.phoneHref,
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        contactType: "general",
        email: siteConfig.contact.officialEmail,
        areaServed: "IN",
      },
    ],
    sameAs: [siteConfig.socials.instagram],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0B0E10] text-[#F3F4F2] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[2px] focus:bg-[#C87945] focus:px-4 py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-[#0B0E10]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <MotionProvider>
          <Navbar />
          <main id="main-content" className="min-h-[calc(100vh-5rem)]">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
