"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SuccessCheckmark } from "./SuccessCheckmark";
import { SubmittedDeviceSummary } from "./SubmittedDeviceSummary";
import { EnquiryMetadata } from "./EnquiryMetadata";
import { ConfirmationActions } from "./ConfirmationActions";
import { NextStepsTimeline } from "./NextStepsTimeline";
import { EnquiryReceipt } from "@/types/sell";
import { ArrowRight } from "@/components/Icons";

interface EnquiryConfirmationProps {
  initialReceipt?: EnquiryReceipt | null;
}

export function EnquiryConfirmation({ initialReceipt }: EnquiryConfirmationProps) {
  const [receipt, setReceipt] = useState<EnquiryReceipt | null>(initialReceipt || null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (initialReceipt) {
      setReceipt(initialReceipt);
      setIsLoaded(true);
      return;
    }

    // Try reading from sessionStorage if not provided via props
    if (typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem("laptop_becho_enquiry_receipt");
        if (stored) {
          const parsed = JSON.parse(stored);
          setReceipt(parsed);
        }
      } catch (e) {
        console.error("Failed to read enquiry receipt from storage", e);
      }
      setIsLoaded(true);
    }
  }, [initialReceipt]);

  // Loading state
  if (!isLoaded) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#1880E6] border-t-transparent animate-spin" />
      </div>
    );
  }

  // Graceful state when user navigates directly without submitting an enquiry
  if (!receipt) {
    return (
      <section className="w-full max-w-[700px] mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[#E3EDF7] text-[#172337] flex items-center justify-center mx-auto mb-5">
          <svg
            className="w-8 h-8 text-[#172337]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-[900] text-[#172337] mb-3">
          No active submission found
        </h1>
        <p className="text-sm sm:text-base text-[#55657B] mb-8 leading-relaxed">
          Please complete our 5-step selling journey to review and submit your device enquiry.
        </p>
        <Link
          href="/sell"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#172337] text-white font-bold text-sm tracking-tight hover:bg-[#233550] transition-colors"
        >
          <span>Start Selling</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </Link>
      </section>
    );
  }

  return (
    <div className="relative w-full overflow-hidden bg-[#F8FAFD] pt-6 sm:pt-10 pb-20 sm:pb-28">
      {/* Decorative ambient background glows matching design */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#E3EDF7]/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none" />

      <section
        aria-labelledby="confirmation-heading"
        className="relative z-10 w-full max-w-[1060px] mx-auto px-4 sm:px-6 md:px-8"
      >
        {/* 1. Success Icon with Radiating Sparkles */}
        <SuccessCheckmark />

        {/* 2. Main Heading: "Enquiry submitted." */}
        <h1
          id="confirmation-heading"
          className="text-4xl sm:text-5xl md:text-[56px] font-[900] tracking-tight text-center mb-3"
        >
          <span className="text-[#172337]">Enquiry </span>
          <span className="text-[#1880E6]">submitted.</span>
        </h1>

        {/* 3. Supporting Copy */}
        <p className="text-[15px] sm:text-[17px] text-[#506176] max-w-[680px] mx-auto text-center leading-relaxed mb-8 sm:mb-10 font-normal">
          Thanks for reaching out to Laptop Becho. We&apos;ve received your enquiry and our team will review your device details. We&apos;ll contact you shortly on your preferred method with the next steps.
        </p>

        {/* 4. Main Enquiry Confirmation Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E3EDF7] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.03)] mb-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Device Summary (~65%) */}
            <div className="flex-1 min-w-0">
              <SubmittedDeviceSummary
                deviceType={receipt.deviceType}
                selectedBrand={receipt.selectedBrand}
                laptopSpecs={receipt.laptopSpecs}
                desktopSpecs={receipt.desktopSpecs}
                ramSpecs={receipt.ramSpecs}
                ssdSpecs={receipt.ssdSpecs}
                hddSpecs={receipt.hddSpecs}
              />
            </div>

            {/* Subtle Divider (Desktop) */}
            <div className="hidden lg:block w-[1px] bg-[#E3EDF7] self-stretch shrink-0" />

            {/* Mobile Divider */}
            <div className="block lg:hidden h-[1px] w-full bg-[#EDF3F9]" />

            {/* Right Column: Enquiry Metadata (~35%) */}
            <div className="w-full lg:w-[320px] xl:w-[350px] shrink-0">
              <EnquiryMetadata
                enquiryId={receipt.enquiryId}
                timestamp={receipt.timestamp}
                contact={receipt.contact}
              />
            </div>
          </div>
        </div>

        {/* 5. Main Confirmation Actions */}
        <ConfirmationActions receipt={receipt} />

        {/* 6. Process Timeline: "What happens next?" */}
        <NextStepsTimeline />
      </section>
    </div>
  );
}
