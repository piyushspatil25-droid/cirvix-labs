"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CirvixLogo, CirvixMark } from "./BrandLogo";
import { ActionButton } from "./ActionButton";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#292E35] bg-[#0B0D10]/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#0B0D10]/85 via-[#0B0D10]/40 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF873D]"
            aria-label="Cirvix Labs Home"
          >
            <span className="hidden sm:inline-flex">
              <CirvixLogo size="sm" />
            </span>
            <span className="inline-flex items-center gap-2.5 sm:hidden">
              <CirvixMark className="h-7 w-auto" />
              <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F5F5F5]">
                CIRVI<span className="text-[#FF873D]">X</span>{" "}
                <span className="font-light text-[#A1A7B0]">LABS</span>
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex min-h-[44px] items-center px-4 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#F5F5F5]"
                      : "text-[#A1A7B0] hover:text-[#F5F5F5]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-2 left-4 right-4 h-[1.5px] bg-[#FF873D]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <ActionButton href="/contact" variant="primary" size="sm">
              Contact Us
            </ActionButton>
          </div>

          {/* Mobile Hamburger Button (44px+ touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#14181E]/85 text-[#F5F5F5] transition-colors hover:border-[#FF873D] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Slide-In Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#0B0D10] lg:hidden"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#292E35] px-5 sm:px-8">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2.5"
                aria-label="Cirvix Labs Home"
              >
                <CirvixMark className="h-7 w-auto" />
                <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F5F5F5]">
                  CIRVI<span className="text-[#FF873D]">X</span>{" "}
                  <span className="font-light text-[#A1A7B0]">LABS</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#292E35] bg-[#14181E] text-[#F5F5F5] transition-colors hover:border-[#FF873D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="tech-grid-bg flex flex-1 flex-col justify-between overflow-y-auto px-6 py-10">
              <nav
                aria-label="Mobile Navigation Links"
                className="flex flex-col divide-y divide-[#292E35]/80 border-y border-[#292E35]/80"
              >
                {[
                  ...siteConfig.navLinks,
                  { label: "Resources", href: "/resources" },
                ].map((link, idx) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[60px] items-center justify-between py-3 transition-colors"
                    >
                      <span
                        className={`font-display text-2xl font-medium tracking-[-0.02em] ${
                          isActive ? "text-[#FF873D]" : "text-[#F5F5F5]"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="tech-label text-[#6E7682]">
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-10 space-y-6">
                <ActionButton
                  href="/contact"
                  variant="primary"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Contact Us
                </ActionButton>
                <div className="border-t border-[#292E35] pt-5 text-xs tracking-[0.12em] text-[#A1A7B0] uppercase">
                  {siteConfig.tagline}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
