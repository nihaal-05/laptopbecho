"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle } from "@/components/Icons";
import { QuoteProgressIndicator } from "./QuoteProgressIndicator";
import { DeviceSummaryPanel } from "./DeviceSummaryPanel";
import { ReviewDeviceDetails } from "./forms/ReviewDeviceDetails";
import { ReviewConditionDetails } from "./forms/ReviewConditionDetails";
import { ReviewContactDetails } from "./forms/ReviewContactDetails";
import { EnquiryConfirmation } from "./confirmation/EnquiryConfirmation";
import {
  DeviceCategoryType,
  LaptopSpecs,
  DesktopSpecs,
  RAMSpecs,
  SSDSpecs,
  HDDSpecs,
  DeviceConditionDraft,
  ContactDraft,
  EnquiryReceipt,
} from "@/types/sell";
import { DEVICE_CATEGORIES } from "./ChooseYourDeviceSection";

interface QuoteReviewStepProps {
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  condition: DeviceConditionDraft;
  contact: ContactDraft;
  onBackToContact: () => void;
  onEditCondition: () => void;
  onEditDetails: () => void;
  onEditDevice: () => void;
}

export function QuoteReviewStep({
  deviceType,
  selectedBrand,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
  condition,
  contact,
  onBackToContact,
  onEditCondition,
  onEditDetails,
  onEditDevice,
}: QuoteReviewStepProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<EnquiryReceipt | null>(null);

  const currentCategory =
    DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Pre-submission completeness validation
  const validateDraft = (): string | null => {
    if (!deviceType) return "Please choose a device category.";
    if (!condition.workingStatus || !condition.physicalCondition) {
      return "Condition details are incomplete. Please review Step 03.";
    }
    if (!contact.fullName.trim() || !contact.phoneNumber.trim() || !contact.serviceArea) {
      return "Contact and service area details are incomplete. Please review Step 04.";
    }
    if (contact.phoneNumber.replace(/\D/g, "").length !== 10) {
      return "Please provide a valid 10-digit mobile number.";
    }
    return null;
  };

  // Submit Handler
  const handleSubmit = async () => {
    const errorMsg = validateDraft();
    if (errorMsg) {
      setSubmissionError(errorMsg);
      document.getElementById("sell-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);

    // Build model display string
    const modelStr =
      deviceType === "laptop"
        ? laptopSpecs.model === "Custom / Other"
          ? laptopSpecs.customModel || "Custom Model"
          : laptopSpecs.model
        : deviceType === "desktop"
        ? desktopSpecs.model
        : deviceType === "ram"
        ? ramSpecs.capacity
        : deviceType === "ssd"
        ? ssdSpecs.capacity
        : hddSpecs.capacity;

    const brandStr =
      deviceType === "laptop"
        ? laptopSpecs.brand
        : deviceType === "desktop"
        ? desktopSpecs.brand
        : deviceType === "ram"
        ? ramSpecs.brand
        : deviceType === "ssd"
        ? ssdSpecs.brand
        : hddSpecs.brand;

    try {
      const response = await fetch("/api/sell/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          device: {
            type: deviceType,
            brand: brandStr,
            model: modelStr,
            specs: {
              laptop: deviceType === "laptop" ? laptopSpecs : undefined,
              desktop: deviceType === "desktop" ? desktopSpecs : undefined,
              ram: deviceType === "ram" ? ramSpecs : undefined,
              ssd: deviceType === "ssd" ? ssdSpecs : undefined,
              hdd: deviceType === "hdd" ? hddSpecs : undefined,
            },
          },
          condition: {
            workingStatus: condition.workingStatus,
            physicalCondition: condition.physicalCondition,
            reportedIssues: condition.reportedIssues,
            additionalNotes: condition.additionalNotes,
            photoCount: condition.photos.length,
          },
          contact: {
            fullName: contact.fullName,
            phoneNumber: contact.phoneNumber,
            email: contact.email,
            preferredContactMethod: contact.preferredContactMethod,
            serviceArea: contact.serviceArea,
            customServiceArea: contact.customServiceArea,
            additionalAddressDetails: contact.additionalAddressDetails,
            additionalNotes: contact.additionalNotes,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to submit selling enquiry. Please try again.");
      }

      const receipt: EnquiryReceipt = {
        enquiryId: data.enquiryId,
        timestamp: data.timestamp,
        deviceType,
        selectedBrand,
        laptopSpecs,
        desktopSpecs,
        ramSpecs,
        ssdSpecs,
        hddSpecs,
        condition,
        contact,
      };

      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem("laptop_becho_enquiry_receipt", JSON.stringify(receipt));
        } catch (e) {
          console.error("Failed to store receipt in session storage", e);
        }
      }

      setSubmissionSuccess(receipt);
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.push("/sell/confirmation");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Your enquiry couldn't be submitted. Please try again.";
      setSubmissionError(message);
      document.getElementById("sell-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // SUCCESS / CONFIRMATION STATE VIEW
  // =========================================================================
  if (submissionSuccess) {
    return <EnquiryConfirmation initialReceipt={submissionSuccess} />;
  }

  // =========================================================================
  // MAIN STEP 05 REVIEW FORM VIEW
  // =========================================================================
  return (
    <section
      aria-labelledby="review-step-heading"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pt-6 sm:pt-8 md:pt-10 pb-16 sm:pb-24"
    >
      {/* ============================================================== */}
      {/* 1. TOP HEADER SECTION: Headings + Progress + Hero Graphic       */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center mb-8 sm:mb-12">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
            <span
              className="w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337]/90 uppercase font-sans">
              SELL YOURS / STEP 05 OF 05
            </span>
          </div>

          {/* Main Display Headline */}
          <h1
            id="review-step-heading"
            className="text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] xl:text-[72px] font-[900] tracking-[-0.035em] leading-[1.04] mb-3 sm:mb-4"
          >
            <span className="block text-[#172337]">Review and</span>
            <span className="block text-[#42A0E7]">submit your enquiry.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-[#55657B] leading-[1.55] max-w-[520px] mb-7 sm:mb-8 font-normal">
            Please check your details below. Once you submit, our team will get in touch with you with the next steps.
          </p>

          {/* 5-Step Progress Indicator (Step 05 Active) */}
          <div className="pt-1">
            <QuoteProgressIndicator currentStep={5} />
          </div>
        </div>

        {/* Right Column: Hero Graphic Composition */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end mt-2 lg:mt-0">
          {/* Background Ambient Aura */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[340px] sm:w-[400px] h-[340px] sm:h-[400px] bg-gradient-to-tr from-[#E3EDF7]/60 via-[#EBF3FB]/35 to-transparent rounded-full pointer-events-none -z-10 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative w-full max-w-[500px] flex items-center justify-center">
            {/* Handwritten annotation overlay */}
            <div
              className="absolute left-0 top-2 sm:top-4 z-10 pointer-events-none select-none text-left"
              aria-hidden="true"
            >
              <div className="text-[14px] sm:text-[15.5px] font-sans font-semibold italic text-[#55657B] leading-tight rotate-[-6deg]">
                Almost there!
                <br />
                <span className="text-[#1880E6] font-bold">Submit your</span>
                <br />
                <span className="text-[#1880E6] font-bold">enquiry</span>
              </div>
              {/* Curved arrow pointing down to laptop */}
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-[#55657B] ml-6 mt-1 rotate-12"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 8 C 12 20, 24 24, 32 26" />
                <polyline points="26 22 33 26 29 32" />
              </svg>
            </div>

            {/* Side Watermark */}
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-none select-none pr-1"
              aria-hidden="true"
            >
              <span className="text-[9px] font-black tracking-[0.25em] text-[#A0CBEB]/50 uppercase">
                SELL
              </span>
              <span className="text-[9px] font-black tracking-[0.25em] text-[#A0CBEB]/50 uppercase">
                REUSE
              </span>
              <span className="text-[9px] font-black tracking-[0.25em] text-[#A0CBEB]/50 uppercase">
                UPGRADE
              </span>
            </div>

            <Image
              src="/images/sell-step-laptop-clean.png"
              alt="Review and submit your selling enquiry"
              width={440}
              height={260}
              priority
              className="object-contain w-full h-auto pointer-events-none transform transition-transform duration-500 hover:scale-[1.01]"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MAIN TWO-COLUMN CONTENT AREA (Review Left, Summary Right)   */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3 Review Cards (~66% width) */}
        <div
          id="sell-form-card"
          className="lg:col-span-8 space-y-6 scroll-mt-20 md:scroll-mt-24"
        >
          {/* Submission Error Alert */}
          {submissionError && (
            <div className="p-4 rounded-2xl bg-[#FFF5F5] border border-[#FED7D7] text-xs sm:text-[13px] text-[#C53030] flex items-center justify-between gap-3 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#E53E3E] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{submissionError}</span>
              </div>
              <button
                type="button"
                onClick={() => setSubmissionError(null)}
                className="text-xs font-bold text-[#E53E3E] hover:underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Card 1: Device Details */}
          <ReviewDeviceDetails
            deviceType={deviceType}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            onEdit={onEditDetails}
          />

          {/* Card 2: Condition Details */}
          <ReviewConditionDetails
            condition={condition}
            onEdit={onEditCondition}
          />

          {/* Card 3: Contact & Location */}
          <ReviewContactDetails
            contact={contact}
            onEdit={onBackToContact}
          />

          {/* Navigation and Submission Actions Row */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DFEBF6] shadow-[0_4px_24px_-4px_rgba(23,35,55,0.04)]">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
              {/* Back to Step 04 */}
              <button
                type="button"
                onClick={onBackToContact}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#1880E6] hover:text-[#172337] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] rounded px-2 py-1 disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>Back</span>
              </button>

              {/* Submit Button & Supporting Note */}
              <div className="flex flex-col items-center sm:items-end gap-1.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#172337] hover:bg-[#233550] text-white text-[15px] sm:text-[16px] font-bold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172337]/40"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Enquiry</span>
                      <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
                    </>
                  )}
                </button>

                <p className="text-[11.5px] text-[#64748B] text-center sm:text-right">
                  Our team will contact you shortly.
                </p>
              </div>
            </div>

            {/* Privacy Agreement Line */}
            <div className="pt-4 mt-5 border-t border-[#EDF3F9] text-center sm:text-left text-[11.5px] text-[#64748B]">
              <span>
                By submitting, you agree to be contacted about this device-selling enquiry. View our{" "}
                <Link href="/help" className="text-[#1880E6] underline hover:text-[#172337]">
                  Privacy Policy
                </Link>
                .
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Compact Enquiry Summary (~34% width) */}
        <div className="lg:col-span-4">
          <DeviceSummaryPanel
            deviceType={deviceType}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            condition={condition}
            contact={contact}
            currentStepNumber={5}
            title="Your Device"
            onEditDevice={onEditDevice}
            onEditDetails={onEditDetails}
            onEditCondition={onEditCondition}
            onEditContact={onBackToContact}
          />
        </div>
      </div>
    </section>
  );
}
