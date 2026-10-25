"use client";

import React from "react";
import { PreferredContactMethod } from "@/types/sell";
import { Check } from "@/components/Icons";

interface PreferredContactMethodSelectorProps {
  value: PreferredContactMethod;
  onChange: (method: "whatsapp" | "call") => void;
}

export function PreferredContactMethodSelector({
  value,
  onChange,
}: PreferredContactMethodSelectorProps) {
  const isWhatsApp = value === "whatsapp";
  const isCall = value === "call" || value === "phone";

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-xs sm:text-[13px] font-bold text-[#172337] tracking-tight">
          Preferred Contact Method <span className="text-[#E53E3E]">*</span>
        </label>
        <span className="text-[11.5px] text-[#64748B] font-normal">
          How should our team reach you?
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Preferred contact method"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
      >
        {/* Option 1: WhatsApp */}
        <button
          type="button"
          role="radio"
          aria-checked={isWhatsApp}
          onClick={() => onChange("whatsapp")}
          className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left group ${
            isWhatsApp
              ? "bg-[#F0F7FD] border-[#1880E6] shadow-[0_4px_16px_-4px_rgba(24,128,230,0.18)] ring-1 ring-[#1880E6]/30"
              : "bg-white border-[#DFEBF6] hover:border-[#BBD8F0] hover:bg-[#F9FBFE] shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* WhatsApp Icon Circle */}
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                isWhatsApp
                  ? "bg-[#25D366]/15 text-[#25D366]"
                  : "bg-[#F3F7FA] text-[#55657B] group-hover:text-[#25D366] group-hover:bg-[#25D366]/10"
              }`}
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.84-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.12-.22-.19-.47-.32" />
              </svg>
            </div>

            {/* Labels */}
            <div className="min-w-0">
              <span className="block text-sm font-bold text-[#172337] tracking-tight">
                WhatsApp
              </span>
              <span className="block text-xs text-[#55657B] mt-0.5 font-normal truncate">
                Contact me on WhatsApp
              </span>
            </div>
          </div>

          {/* Radio Checkmark Circle */}
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ml-3 transition-all ${
              isWhatsApp
                ? "bg-[#1880E6] text-white shadow-sm ring-2 ring-[#1880E6]/20"
                : "border-2 border-[#CBD5E1] bg-white group-hover:border-[#94A3B8]"
            }`}
          >
            {isWhatsApp && <Check className="w-3 h-3 text-white stroke-[3.5]" />}
          </div>
        </button>

        {/* Option 2: Phone Call */}
        <button
          type="button"
          role="radio"
          aria-checked={isCall}
          onClick={() => onChange("call")}
          className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none text-left group ${
            isCall
              ? "bg-[#F0F7FD] border-[#1880E6] shadow-[0_4px_16px_-4px_rgba(24,128,230,0.18)] ring-1 ring-[#1880E6]/30"
              : "bg-white border-[#DFEBF6] hover:border-[#BBD8F0] hover:bg-[#F9FBFE] shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* Phone Call Icon Circle */}
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                isCall
                  ? "bg-[#1880E6]/15 text-[#1880E6]"
                  : "bg-[#F3F7FA] text-[#55657B] group-hover:text-[#1880E6] group-hover:bg-[#1880E6]/10"
              }`}
            >
              <svg
                className="w-5 h-5 fill-none stroke-current stroke-2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>

            {/* Labels */}
            <div className="min-w-0">
              <span className="block text-sm font-bold text-[#172337] tracking-tight">
                Phone Call
              </span>
              <span className="block text-xs text-[#55657B] mt-0.5 font-normal truncate">
                Contact me by phone
              </span>
            </div>
          </div>

          {/* Radio Checkmark Circle */}
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ml-3 transition-all ${
              isCall
                ? "bg-[#1880E6] text-white shadow-sm ring-2 ring-[#1880E6]/20"
                : "border-2 border-[#CBD5E1] bg-white group-hover:border-[#94A3B8]"
            }`}
          >
            {isCall && <Check className="w-3 h-3 text-white stroke-[3.5]" />}
          </div>
        </button>
      </div>
    </div>
  );
}
