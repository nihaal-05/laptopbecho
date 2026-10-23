"use client";

import React from "react";
import { ContactDraft } from "@/types/sell";

interface ReviewContactDetailsProps {
  contact: ContactDraft;
  onEdit: () => void;
}

export function ReviewContactDetails({
  contact,
  onEdit,
}: ReviewContactDetailsProps) {
  // Format preferred contact method display label
  const methodLabel =
    contact.preferredContactMethod === "phone"
      ? "Phone Call"
      : contact.preferredContactMethod === "whatsapp"
      ? "WhatsApp"
      : contact.preferredContactMethod === "email"
      ? "Email"
      : "Phone Call";

  // Hyderabad area display
  const areaDisplay =
    contact.serviceArea === "Other Hyderabad Area" && contact.customServiceArea
      ? `${contact.customServiceArea} (Other)`
      : contact.serviceArea || "Not specified";

  // Additional info display
  const additionalDisplay =
    contact.additionalAddressDetails || contact.additionalNotes || "-";

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 md:p-8 border border-[#DFEBF6] shadow-[0_4px_24px_-4px_rgba(23,35,55,0.04)]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-[#EDF3F9]">
        <div className="flex items-center gap-3.5">
          {/* Badge Icon */}
          <div className="w-10 h-10 rounded-full bg-[#EBF5FD] text-[#1880E6] flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <h3 className="text-[17px] sm:text-[18px] font-[800] text-[#172337] tracking-tight">
              Contact &amp; Location
            </h3>
            <p className="text-xs sm:text-[13px] text-[#64748B] font-normal">
              How we can reach you and your preferred area.
            </p>
          </div>
        </div>

        {/* Edit Button */}
        <button
          type="button"
          onClick={onEdit}
          className="px-4 py-1.5 rounded-full text-xs font-bold text-[#1880E6] border border-[#BBD8F0] hover:bg-[#EBF5FC] hover:border-[#1880E6] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6]"
        >
          Edit
        </button>
      </div>

      {/* Content Body */}
      <div className="pt-5 sm:pt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-[13px]">
        {/* Column 1 */}
        <div className="space-y-2.5">
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Full Name</span>
            <span className="font-bold text-[#172337] text-right">{contact.fullName || "-"}</span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Phone Number</span>
            <span className="font-mono font-bold text-[#172337] text-right">
              {contact.phoneNumber ? `+91 ${contact.phoneNumber}` : "-"}
            </span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Email Address</span>
            <span className="font-bold text-[#172337] text-right max-w-[60%] truncate">
              {contact.email || "-"}
            </span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Preferred Contact</span>
            <span className="font-bold text-[#172337] text-right">{methodLabel}</span>
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-2.5">
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Hyderabad Area</span>
            <span className="font-bold text-[#172337] text-right">{areaDisplay}</span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Additional Details</span>
            <span className="font-bold text-[#172337] text-right max-w-[65%] truncate">
              {additionalDisplay}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
