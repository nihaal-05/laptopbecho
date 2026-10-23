"use client";

import React, { useState } from "react";
import { CopyIcon, Check } from "@/components/Icons";
import { ContactDraft } from "@/types/sell";

interface EnquiryMetadataProps {
  enquiryId: string;
  timestamp: string;
  contact: ContactDraft;
}

export function EnquiryMetadata({
  enquiryId,
  timestamp,
  contact,
}: EnquiryMetadataProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!enquiryId) return;
    navigator.clipboard.writeText(enquiryId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format Indian date and time (e.g., "19 Oct 2024, 12:45 PM")
  const dateObj = timestamp ? new Date(timestamp) : new Date();
  const formattedDate = dateObj.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const formattedTime = dateObj.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const formattedDateTime = `${formattedDate}, ${formattedTime}`;

  // Formatted Service Area
  const serviceAreaDisplay =
    contact.serviceArea === "Other Hyderabad Area" && contact.customServiceArea
      ? `${contact.customServiceArea}, Hyderabad`
      : contact.serviceArea
      ? `${contact.serviceArea}, Hyderabad`
      : "Hyderabad";

  // Formatted Contact Method
  const contactMethodDisplay =
    contact.preferredContactMethod === "phone"
      ? "Phone Call"
      : contact.preferredContactMethod === "whatsapp"
      ? "WhatsApp"
      : contact.preferredContactMethod === "email"
      ? "Email"
      : "Phone Call";

  return (
    <div className="flex flex-col justify-between h-full space-y-6">
      {/* Top Box: Enquiry Reference ID with Copy Button */}
      <div className="bg-[#F8FAFD] rounded-xl p-4 sm:p-5 border border-[#E3EDF7]/80 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
            Enquiry Reference
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-white text-[#64748B] hover:text-[#1880E6] transition-colors cursor-pointer group flex items-center gap-1"
            title="Copy reference ID"
            aria-label="Copy reference ID"
          >
            {copied ? (
              <span className="text-[11px] font-medium text-[#0A9648] flex items-center gap-1">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                Copied
              </span>
            ) : (
              <CopyIcon className="w-4 h-4 text-[#64748B] group-hover:text-[#1880E6]" />
            )}
          </button>
        </div>

        <div className="mt-1">
          <span className="text-base sm:text-[17px] font-mono font-bold text-[#172337] tracking-tight select-all">
            {enquiryId}
          </span>
        </div>
      </div>

      {/* 3 Information Rows with Sky-Blue Outline Icons */}
      <div className="space-y-4 pt-1">
        {/* Row 1: Submitted On */}
        <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2.5 text-[#64748B]">
            <svg
              className="w-4 h-4 text-[#1880E6] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className="font-normal">Submitted On</span>
          </div>
          <span className="font-semibold text-[#172337] text-right">
            {formattedDateTime}
          </span>
        </div>

        {/* Row 2: Service Area */}
        <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2.5 text-[#64748B]">
            <svg
              className="w-4 h-4 text-[#1880E6] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="font-normal">Service Area</span>
          </div>
          <span className="font-semibold text-[#172337] text-right truncate max-w-[160px]">
            {serviceAreaDisplay}
          </span>
        </div>

        {/* Row 3: Preferred Contact */}
        <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2.5 text-[#64748B]">
            <svg
              className="w-4 h-4 text-[#1880E6] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="font-normal">Preferred Contact</span>
          </div>
          <span className="font-semibold text-[#172337] text-right">
            {contactMethodDisplay}
          </span>
        </div>
      </div>
    </div>
  );
}
