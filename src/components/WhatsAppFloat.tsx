"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

export function WhatsAppFloat() {
  const url = getWhatsAppUrl();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Cirvix Labs on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-[4px] border border-[#292E35] bg-[#14181E]/95 px-3.5 text-[#F5F5F5] shadow-[0_8px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF873D]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#FF873D]/15 text-[#FF873D] transition-colors group-hover:bg-[#FF873D] group-hover:text-[#0B0D10]">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden text-[11px] font-medium uppercase tracking-[0.13em] text-[#F5F5F5] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
