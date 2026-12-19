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
      className="group fixed right-5 bottom-5 z-40 inline-flex h-11 items-center gap-2.5 rounded-[3px] border border-[#2E373E] bg-[#171C20]/95 px-3.5 text-[#F3F4F2] backdrop-blur-md transition-colors duration-200 hover:border-[#C87945]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#C87945]/15 text-[#C87945] transition-colors group-hover:bg-[#C87945] group-hover:text-[#0B0E10]">
        <MessageCircle className="h-3.5 w-3.5" />
      </span>
      <span className="hidden font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[#F3F4F2] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
