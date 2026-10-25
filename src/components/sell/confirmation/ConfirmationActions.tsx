"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { EnquiryReceipt } from "@/types/sell";
import { CONTACT_CONFIG, getEnquiryWhatsAppUrl } from "@/config/contact";

interface ConfirmationActionsProps {
  receipt?: EnquiryReceipt | null;
}

export function ConfirmationActions({ receipt }: ConfirmationActionsProps) {
  // Build device description
  let deviceDescription = "device";
  if (receipt?.deviceType) {
    const category = receipt.deviceType.toUpperCase();
    const brand = receipt.selectedBrand || "";
    let model = "";
    if (receipt.deviceType === "laptop") {
      model = receipt.laptopSpecs?.model || "";
    } else if (receipt.deviceType === "desktop") {
      model = receipt.desktopSpecs?.model || "";
    } else if (receipt.deviceType === "ram") {
      model = receipt.ramSpecs?.capacity || "";
    } else if (receipt.deviceType === "ssd") {
      model = receipt.ssdSpecs?.capacity || "";
    } else if (receipt.deviceType === "hdd") {
      model = receipt.hddSpecs?.capacity || "";
    }
    deviceDescription = `${category}${brand ? ` (${brand}${model ? ` ${model}` : ""})` : ""}`;
  }

  const referenceCode = receipt?.enquiryId || "LB-2026-SUBMISSION";
  const customerName = receipt?.contact?.fullName;
  const whatsappUrl = getEnquiryWhatsAppUrl(referenceCode, deviceDescription, customerName);

  return (
    <div className="flex flex-col items-center justify-center mt-8 sm:mt-10">
      {/* Section Heading (Prompt Section 10) */}
      <div className="text-center mb-4 sm:mb-5">
        <h3 className="text-base sm:text-lg font-bold text-[#172337] tracking-tight">
          Need to contact our team?
        </h3>
        <p className="text-xs sm:text-[13px] text-[#55657B] mt-0.5">
          Speak with our Hyderabad evaluation desk directly or chat on WhatsApp.
        </p>
      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
        {/* Primary Contact Action: Call Our Team */}
        <a
          href={CONTACT_CONFIG.telephoneHref}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-white text-[15px] font-bold tracking-tight transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
          aria-label="Call Laptop Becho team at 097634 36459"
        >
          <PhoneIcon className="w-4 h-4 text-[#A0CBEB] transition-transform duration-200 group-hover:scale-110" />
          <span>Call Our Team</span>
        </a>

        {/* Secondary Contact Action: Send My Enquiry on WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-[15px] font-bold tracking-tight transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
          aria-label="Send your enquiry details to Laptop Becho on WhatsApp"
        >
          <WhatsAppIcon className="w-4 h-4 fill-white transition-transform duration-200 group-hover:scale-110" />
          <span>Chat on WhatsApp</span>
        </a>

        {/* Tertiary Action: Back to Home */}
        <Link
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] text-[15px] font-bold tracking-tight border border-[#A0CBEB]/80 hover:border-[#1880E6] transition-all duration-200 cursor-pointer group"
        >
          <span>Back to Home</span>
          <ArrowRight className="w-4 h-4 text-[#172337] transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Official Business Notice */}
      <div className="mt-5 text-center">
        <p className="text-xs sm:text-[13px] text-[#55657B] font-normal">
          Direct helpline:{" "}
          <a
            href={CONTACT_CONFIG.telephoneHref}
            className="font-semibold text-[#172337] hover:text-[#1880E6] transition-colors"
          >
            {CONTACT_CONFIG.displayPhone}
          </a>{" "}
          • Hyderabad, Telangana • Mon–Sat (10:00 AM – 8:00 PM IST)
        </p>
      </div>
    </div>
  );
}

export default ConfirmationActions;
