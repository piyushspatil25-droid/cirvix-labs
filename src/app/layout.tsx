import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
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

export const viewport: Viewport = {
  themeColor: "#0B0D10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Cirvix Labs — Hardware Engineering & Product Development",
    template: "%s | Cirvix Labs",
  },
  description: siteConfig.description,
  keywords: [
    "Hardware Engineering",
    "Product Development",
    "PCB Design",
    "Multilayer PCB Layout",
    "Embedded Systems",
    "Hardware Prototyping",
    "Electronics Engineering",
    "Manufacturing Support",
    "Cirvix Labs",
  ],
  authors: [{ name: "Cirvix Labs" }],
  creator: "Cirvix Labs",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Cirvix Labs — From Concept to Creation.",
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-pcb.jpg",
        width: 1200,
        height: 630,
        alt: "Cirvix Labs Hardware Engineering & PCB Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cirvix Labs — Hardware Engineering & Product Development",
    description: siteConfig.description,
    images: ["/images/hero-pcb.jpg"],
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
    email: siteConfig.contact.email,
    sameAs: [
      siteConfig.socials.linkedin,
      siteConfig.socials.instagram,
      siteConfig.socials.youtube,
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-[#0B0D10] text-[#F5F5F5] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[3px] focus:bg-[#FF873D] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-[#0B0D10]"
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
