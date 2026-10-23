"use client";

import React from "react";
import { PreferredContactMethod } from "@/types/sell";
import { Check } from "@/components/Icons";

interface PreferredContactMethodSelectorProps {
  value: PreferredContactMethod;
  onChange: (method: PreferredContactMethod) => void;
  hasEmail: boolean;
  onRequireEmailNotice?: () => void;
}

export function PreferredContactMethodSelector({
  value,
  onChange,
  hasEmail,
  onRequireEmailNotice,
}: PreferredContactMethodSelectorProps) {
  const handleSelect = (method: PreferredContactMethod) => {
    if (method === "email" && !hasEmail) {
      if (onRequireEmailNotice) {
        onRequireEmailNotice();
      }
      return;
    }
    onChange(method);
  };

  return (
    <div className="w-full">
      <label className="block text-xs sm:text-[13px] font-bold text-[#172337] mb-2 tracking-tight">
        Preferred Contact Method
      </label>

      <div
        role="radiogroup"
        aria-label="Preferred contact method"
        className="grid grid-cols-3 gap-2.5 sm:gap-3"
      >
        {/* Option 1: Phone */}
        <button
          type="button"
          role="radio"
          aria-checked={value === "phone"}
          onClick={() => handleSelect("phone")}
          className={`flex items-center justify-center gap-2 py-3 px-3 sm:px-4 rounded-xl border text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer select-none text-center ${
            value === "phone"
              ? "bg-[#F0F7FD] border-[#1880E6] text-[#172337] shadow-[0_2px_8px_-2px_rgba(24,128,230,0.18)]"
              : "bg-white border-[#DFEBF6] text-[#55657B] hover:border-[#BBD8F0] hover:text-[#172337] hover:bg-[#F9FBFE]"
          }`}
        >
          {/* Check / Radio Indicator */}
          <div
            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              value === "phone"
                ? "bg-[#1880E6] text-white"
                : "border border-[#CBD5E1] bg-white"
            }`}
          >
            {value === "phone" && <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />}
          </div>

          <span>Phone</span>
        </button>

        {/* Option 2: WhatsApp */}
        <button
          type="button"
          role="radio"
          aria-checked={value === "whatsapp"}
          onClick={() => handleSelect("whatsapp")}
          className={`flex items-center justify-center gap-2 py-3 px-3 sm:px-4 rounded-xl border text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer select-none text-center ${
            value === "whatsapp"
              ? "bg-[#F0F7FD] border-[#1880E6] text-[#172337] shadow-[0_2px_8px_-2px_rgba(24,128,230,0.18)]"
              : "bg-white border-[#DFEBF6] text-[#55657B] hover:border-[#BBD8F0] hover:text-[#172337] hover:bg-[#F9FBFE]"
          }`}
        >
          {/* WhatsApp Icon */}
          <svg
            className={`w-4 h-4 shrink-0 transition-colors ${
              value === "whatsapp" ? "text-[#25D366]" : "text-[#55657B]"
            }`}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.84-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.12-.22-.19-.47-.32" />
          </svg>

          <span>WhatsApp</span>
        </button>

        {/* Option 3: Email */}
        <button
          type="button"
          role="radio"
          aria-checked={value === "email"}
          onClick={() => handleSelect("email")}
          title={!hasEmail ? "Enter your email address first" : undefined}
          className={`flex items-center justify-center gap-2 py-3 px-3 sm:px-4 rounded-xl border text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer select-none text-center ${
            value === "email"
              ? "bg-[#F0F7FD] border-[#1880E6] text-[#172337] shadow-[0_2px_8px_-2px_rgba(24,128,230,0.18)]"
              : !hasEmail
              ? "bg-[#FBFDFE] border-[#EAF0F6] text-[#94A3B8] hover:border-[#D1DFEC]"
              : "bg-white border-[#DFEBF6] text-[#55657B] hover:border-[#BBD8F0] hover:text-[#172337] hover:bg-[#F9FBFE]"
          }`}
        >
          {/* Email Icon */}
          <svg
            className={`w-4 h-4 shrink-0 transition-colors ${
              value === "email" ? "text-[#1880E6]" : "text-[#55657B]"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>

          <span>Email</span>
        </button>
      </div>
    </div>
  );
}
