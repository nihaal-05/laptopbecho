"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { QuoteProgressIndicator } from "./QuoteProgressIndicator";
import { DeviceSummaryPanel } from "./DeviceSummaryPanel";
import { WorkingStatusSelector } from "./forms/WorkingStatusSelector";
import { PhysicalConditionSelector } from "./forms/PhysicalConditionSelector";
import { DeviceIssueSelector } from "./forms/DeviceIssueSelector";
import { DevicePhotoUpload } from "./forms/DevicePhotoUpload";
import {
  DeviceCategoryType,
  LaptopSpecs,
  DesktopSpecs,
  RAMSpecs,
  SSDSpecs,
  HDDSpecs,
  DeviceConditionDraft,
  WorkingStatus,
  PhysicalCondition,
  UploadedPhoto,
} from "@/types/sell";
import { DEVICE_CATEGORIES } from "./ChooseYourDeviceSection";

interface DeviceConditionStepProps {
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  condition: DeviceConditionDraft;
  onUpdateCondition: (condition: DeviceConditionDraft) => void;
  onBackToDetails: () => void;
  onEditDevice: () => void;
  onContinueToContact: () => void;
}

export function DeviceConditionStep({
  deviceType,
  selectedBrand,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
  condition,
  onUpdateCondition,
  onBackToDetails,
  onEditDevice,
  onContinueToContact,
}: DeviceConditionStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const currentCategory =
    DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Dynamic Headline wording
  const headlineHighlight =
    deviceType === "laptop"
      ? "your laptop?"
      : deviceType === "desktop"
      ? "your desktop?"
      : deviceType === "ram"
      ? "your RAM?"
      : deviceType === "ssd"
      ? "your SSD?"
      : "your HDD?";

  // Working status change handler
  const handleWorkingStatusChange = (status: WorkingStatus) => {
    onUpdateCondition({
      ...condition,
      workingStatus: status,
      // If moving back to fully-working, clear reported issues
      reportedIssues: status === "fully-working" ? [] : condition.reportedIssues,
    });
    if (errors.workingStatus) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.workingStatus;
        return next;
      });
    }
  };

  // Physical condition change handler
  const handlePhysicalConditionChange = (physCondition: PhysicalCondition) => {
    onUpdateCondition({
      ...condition,
      physicalCondition: physCondition,
    });
    if (errors.physicalCondition) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.physicalCondition;
        return next;
      });
    }
  };

  // Issues toggle handler
  const handleIssuesChange = (issues: string[]) => {
    onUpdateCondition({
      ...condition,
      reportedIssues: issues,
    });
  };

  // Additional notes handler
  const handleNotesChange = (notes: string) => {
    onUpdateCondition({
      ...condition,
      additionalNotes: notes,
    });
  };

  // Photos change handler
  const handlePhotosChange = (photos: UploadedPhoto[]) => {
    onUpdateCondition({
      ...condition,
      photos,
    });
  };

  // Validation before advancing to Step 04
  const handleValidateAndContinue = () => {
    const newErrors: Record<string, string> = {};

    if (!condition.workingStatus) {
      newErrors.workingStatus = "Please select the working status of your device";
    }

    if (!condition.physicalCondition) {
      newErrors.physicalCondition = "Please select the physical condition of your device";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      requestAnimationFrame(() => {
        const firstInvalid = document.querySelector('[aria-invalid="true"], .border-[#E63946]');
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          document.getElementById("sell-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }

    onContinueToContact();
  };

  // Hero graphic source
  const heroGraphicSrc =
    deviceType === "laptop"
      ? "/images/sell-step-laptop-clean.png"
      : "/images/sell-hero-composition.png";

  const showIssuesSection =
    condition.workingStatus === "minor-issues" ||
    condition.workingStatus === "not-working";

  return (
    <section
      aria-labelledby="device-condition-heading"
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
              SELL YOURS / STEP 03 OF 05
            </span>
          </div>

          {/* Main Display Headline */}
          <h1
            id="device-condition-heading"
            className="text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] xl:text-[72px] font-[900] tracking-[-0.035em] leading-[1.04] mb-3 sm:mb-4"
          >
            <span className="block text-[#172337]">What&apos;s the</span>
            <span className="block text-[#172337]">condition of</span>
            <span className="block text-[#42A0E7]">{headlineHighlight}</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-[#55657B] leading-[1.55] max-w-[500px] mb-7 sm:mb-8 font-normal">
            Help us understand the condition of your device so we can give you a fair offer.
          </p>

          {/* 5-Step Progress Indicator (Step 03 Active) */}
          <div className="pt-1">
            <QuoteProgressIndicator currentStep={3} />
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
              className="absolute left-0 top-4 sm:top-6 z-10 pointer-events-none select-none text-left"
              aria-hidden="true"
            >
              <div className="text-[14px] sm:text-[15.5px] font-sans font-semibold italic text-[#55657B] leading-tight rotate-[-6deg]">
                Good condition?
                <br />
                Minor issues?
                <br />
                <span className="text-[#1880E6] font-bold">Let us know!</span>
              </div>
              {/* Curved arrow pointing to laptop */}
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
              src={heroGraphicSrc}
              alt={`Condition assessment for your ${currentCategory.label}`}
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
      {/* 2. MAIN TWO-COLUMN CONTENT AREA (Form Left, Summary Right)     */}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Device Condition Form (~67% width) */}
        <div
          id="sell-form-card"
          className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-[#DFEBF6] shadow-[0_12px_40px_-10px_rgba(23,35,55,0.06)] scroll-mt-20 md:scroll-mt-24"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleValidateAndContinue();
            }}
            noValidate
          >
            {/* 1. Working Status Selector */}
            <WorkingStatusSelector
              deviceLabel={currentCategory.label}
              value={condition.workingStatus}
              onChange={handleWorkingStatusChange}
              error={errors.workingStatus}
            />

            {/* 2. Physical Condition Selector */}
            <PhysicalConditionSelector
              deviceType={deviceType}
              value={condition.physicalCondition}
              onChange={handlePhysicalConditionChange}
              error={errors.physicalCondition}
            />

            {/* 3. Conditional Specific Issues (Appears on minor-issues / not-working) */}
            {showIssuesSection && (
              <DeviceIssueSelector
                deviceType={deviceType}
                selectedIssues={condition.reportedIssues}
                onChangeIssues={handleIssuesChange}
                additionalNotes={condition.additionalNotes}
                onChangeNotes={handleNotesChange}
              />
            )}

            {/* 4. Optional Photo Upload */}
            <DevicePhotoUpload
              deviceLabel={currentCategory.label}
              photos={condition.photos}
              onChangePhotos={handlePhotosChange}
            />

            {/* 5. Navigation Buttons Row */}
            <div className="flex items-center justify-between pt-8 sm:pt-10 mt-8 border-t border-[#EDF3F9]">
              {/* Back to Step 02 Button */}
              <button
                type="button"
                onClick={onBackToDetails}
                className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#1880E6] hover:text-[#172337] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] rounded px-2 py-1"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>Back</span>
              </button>

              {/* Continue to Contact Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172337] hover:bg-[#233550] text-white text-[15px] sm:text-[16px] font-bold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172337]/40"
              >
                <span>Continue to Contact</span>
                <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Selected Device Live Summary (~33% width) */}
        <div className="lg:col-span-4">
          <DeviceSummaryPanel
            deviceType={deviceType}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            condition={condition}
            currentStepNumber={3}
            onEditDevice={onEditDevice}
            onEditDetails={onBackToDetails}
            onEditCondition={() => {
              document.getElementById("sell-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          />
        </div>
      </div>
    </section>
  );
}
