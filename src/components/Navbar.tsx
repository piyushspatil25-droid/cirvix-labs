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
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-250 ${
          scrolled
            ? "border-b border-[#22292E] bg-[#0B0E10]/95 backdrop-blur-md"
            : "border-b border-transparent bg-[#0B0E10]/75 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87945]"
            aria-label="Cirvix Labs Home"
          >
            <span className="hidden sm:inline-flex">
              <CirvixLogo size="sm" />
            </span>
            <span className="inline-flex items-center gap-2.5 sm:hidden">
              <CirvixMark className="h-7 w-auto" />
              <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F3F4F2]">
                CIRVI<span className="text-[#C87945]">X</span>{" "}
                <span className="font-light text-[#A8B0B5]">LABS</span>
              </span>
            </span>
          </Link>

          {/* Primary Navigation (Home, About, Services, Industries, Contact) */}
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
                  className={`relative flex min-h-[44px] items-center px-4 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-[#F3F4F2]"
                      : "text-[#A8B0B5] hover:text-[#F3F4F2]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-2 left-4 right-4 h-[1.5px] bg-[#C87945]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA: REQUEST A QUOTE */}
          <div className="hidden lg:block">
            <ActionButton href="/contact" variant="primary" size="sm">
              Request a Quote
            </ActionButton>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#22292E] bg-[#171C20] text-[#F3F4F2] transition-colors hover:border-[#C87945] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Clean Mobile Slide-In Navigation */}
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
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#0B0E10] lg:hidden"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#22292E] px-5 sm:px-8">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2.5"
                aria-label="Cirvix Labs Home"
              >
                <CirvixMark className="h-7 w-auto" />
                <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F3F4F2]">
                  CIRVI<span className="text-[#C87945]">X</span>{" "}
                  <span className="font-light text-[#A8B0B5]">LABS</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#22292E] bg-[#171C20] text-[#F3F4F2] transition-colors hover:border-[#C87945]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
              <nav
                aria-label="Mobile Navigation Links"
                className="flex flex-col divide-y divide-[#22292E] border-y border-[#22292E]"
              >
                {siteConfig.navLinks.map((link, idx) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[58px] items-center justify-between py-3 transition-colors"
                    >
                      <span
                        className={`font-display text-2xl font-medium tracking-[-0.02em] ${
                          isActive ? "text-[#C87945]" : "text-[#F3F4F2]"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="tech-label text-[#768087]">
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
                  Request a Quote
                </ActionButton>
                <div className="border-t border-[#22292E] pt-5">
                  <p className="tech-label text-[10px] text-[#768087]">
                    {siteConfig.descriptor}
                  </p>
                  <p className="mt-2 text-xs text-[#A8B0B5]">
                    {siteConfig.contact.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
