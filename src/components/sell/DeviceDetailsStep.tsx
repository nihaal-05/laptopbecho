"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { QuoteProgressIndicator } from "./QuoteProgressIndicator";
import { DeviceSummaryPanel } from "./DeviceSummaryPanel";
import { LaptopDetailsFields } from "./forms/LaptopDetailsFields";
import { DesktopDetailsFields } from "./forms/DesktopDetailsFields";
import { RAMDetailsFields } from "./forms/RAMDetailsFields";
import { SSDDetailsFields } from "./forms/SSDDetailsFields";
import { HDDDetailsFields } from "./forms/HDDDetailsFields";
import {
  DeviceCategoryType,
  LaptopSpecs,
  DesktopSpecs,
  RAMSpecs,
  SSDSpecs,
  HDDSpecs,
} from "@/types/sell";
import { DEVICE_CATEGORIES } from "./ChooseYourDeviceSection";

interface DeviceDetailsStepProps {
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  onUpdateLaptopSpecs: (specs: LaptopSpecs) => void;
  onUpdateDesktopSpecs: (specs: DesktopSpecs) => void;
  onUpdateRAMSpecs: (specs: RAMSpecs) => void;
  onUpdateSSDSpecs: (specs: SSDSpecs) => void;
  onUpdateHDDSpecs: (specs: HDDSpecs) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function DeviceDetailsStep({
  deviceType,
  selectedBrand,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
  onUpdateLaptopSpecs,
  onUpdateDesktopSpecs,
  onUpdateRAMSpecs,
  onUpdateSSDSpecs,
  onUpdateHDDSpecs,
  onBack,
  onContinue,
}: DeviceDetailsStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const currentCategory =
    DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Dynamic Headline wording
  const headlineHighlight =
    deviceType === "laptop"
      ? "your laptop."
      : deviceType === "desktop"
      ? "your desktop."
      : deviceType === "ram"
      ? "your RAM."
      : deviceType === "ssd"
      ? "your SSD."
      : "your HDD.";

  // Form field update handlers
  const handleLaptopFieldChange = (field: keyof LaptopSpecs, value: string) => {
    onUpdateLaptopSpecs({ ...laptopSpecs, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleDesktopFieldChange = (field: keyof DesktopSpecs, value: string) => {
    onUpdateDesktopSpecs({ ...desktopSpecs, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleRAMFieldChange = (field: keyof RAMSpecs, value: string) => {
    onUpdateRAMSpecs({ ...ramSpecs, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSSDFieldChange = (field: keyof SSDSpecs, value: string) => {
    onUpdateSSDSpecs({ ...ssdSpecs, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleHDDFieldChange = (field: keyof HDDSpecs, value: string) => {
    onUpdateHDDSpecs({ ...hddSpecs, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Validation before advancing to Step 03
  const handleValidateAndContinue = () => {
    const newErrors: Record<string, string> = {};

    if (deviceType === "laptop") {
      const brandTrimmed = (laptopSpecs.brand || "").trim();
      const effectiveModel =
        laptopSpecs.model === "Custom / Other" && laptopSpecs.customModel
          ? laptopSpecs.customModel
          : laptopSpecs.model === "Custom / Other"
          ? ""
          : laptopSpecs.model || laptopSpecs.customModel || "";
      const modelTrimmed = effectiveModel.trim();

      if (!brandTrimmed) newErrors.brand = "Please enter or select a brand";
      if (!modelTrimmed) newErrors.model = "Please enter or select a model";
      if (!laptopSpecs.year) newErrors.year = "Please choose purchase year";
      if (!laptopSpecs.screenSize) newErrors.screenSize = "Please choose screen size";
      if (!laptopSpecs.processor) newErrors.processor = "Please choose processor";
      if (!laptopSpecs.ram) newErrors.ram = "Please select RAM capacity";
      if (!laptopSpecs.storage) newErrors.storage = "Please select storage capacity";

      if (brandTrimmed && modelTrimmed && Object.keys(newErrors).length === 0) {
        onUpdateLaptopSpecs({
          ...laptopSpecs,
          brand: brandTrimmed,
          model: modelTrimmed,
          customModel: modelTrimmed,
        });
      }
    } else if (deviceType === "desktop") {
      if (!desktopSpecs.desktopType) newErrors.desktopType = "Please select desktop form";
      if (!desktopSpecs.brand) newErrors.brand = "Please choose a brand";
      if (!desktopSpecs.processor) newErrors.processor = "Please select processor";
      if (!desktopSpecs.ram) newErrors.ram = "Please select RAM";
      if (!desktopSpecs.storage) newErrors.storage = "Please select storage";
    } else if (deviceType === "ram") {
      if (!ramSpecs.generation) newErrors.generation = "Please select RAM generation";
      if (!ramSpecs.capacity) newErrors.capacity = "Please select capacity per stick";
      if (!ramSpecs.quantity) newErrors.quantity = "Please choose stick quantity";
      if (!ramSpecs.formFactor) newErrors.formFactor = "Please select form factor";
    } else if (deviceType === "ssd") {
      if (!ssdSpecs.interfaceType) newErrors.interfaceType = "Please select SSD interface";
      if (!ssdSpecs.capacity) newErrors.capacity = "Please choose capacity";
      if (!ssdSpecs.quantity) newErrors.quantity = "Please choose drive quantity";
    } else if (deviceType === "hdd") {
      if (!hddSpecs.driveType) newErrors.driveType = "Please select drive type";
      if (!hddSpecs.capacity) newErrors.capacity = "Please choose capacity";
      if (!hddSpecs.quantity) newErrors.quantity = "Please choose drive quantity";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      requestAnimationFrame(() => {
        const firstInvalid = document.querySelector('[aria-invalid="true"], input:invalid, .border-[#E63946]');
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
          if (firstInvalid instanceof HTMLElement && typeof firstInvalid.focus === "function") {
            firstInvalid.focus();
          }
        } else {
          document.getElementById("sell-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }

    onContinue();
  };

  // Hero graphic source for Step 02
  const heroGraphicSrc =
    deviceType === "laptop"
      ? "/images/sell-step02-laptop.png"
      : "/images/sell-hero-composition.png";

  return (
    <section
      aria-labelledby="device-details-heading"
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
              SELL YOURS / STEP 02 OF 05
            </span>
          </div>

          {/* Main Display Headline */}
          <h1
            id="device-details-heading"
            className="text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] xl:text-[72px] font-[900] tracking-[-0.035em] leading-[1.04] mb-3 sm:mb-4"
          >
            <span className="block text-[#172337]">Tell us about</span>
            <span className="block text-[#42A0E7]">{headlineHighlight}</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-[#55657B] leading-[1.55] max-w-[500px] mb-7 sm:mb-8 font-normal">
            Enter your {currentCategory.label.toLowerCase()} details so we can give you a more accurate offer.
          </p>

          {/* 5-Step Progress Indicator (Step 02 Active) */}
          <div className="pt-1">
            <QuoteProgressIndicator currentStep={2} />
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
            <Image
              src={heroGraphicSrc}
              alt={`Enter details for your ${currentCategory.label}`}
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
        {/* Left Column: Device Details Form (67% width) */}
        <div
          id="sell-form-card"
          className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-[#DFEBF6] shadow-[0_12px_40px_-10px_rgba(23,35,55,0.06)] scroll-mt-20 md:scroll-mt-24"
        >
          {/* Form Header */}
          <div className="mb-7 pb-4 border-b border-[#EDF3F9]">
            <h2 className="text-2xl sm:text-[26px] font-[900] text-[#172337] tracking-tight">
              {currentCategory.label} Details
            </h2>
            <p className="text-sm text-[#55657B] mt-1 font-medium">
              Select your brand, model and key specifications.
            </p>
          </div>

          {/* Dynamic Category Specific Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleValidateAndContinue();
            }}
            noValidate
          >
            {deviceType === "laptop" && (
              <LaptopDetailsFields
                specs={laptopSpecs}
                onChange={handleLaptopFieldChange}
                errors={errors}
              />
            )}

            {deviceType === "desktop" && (
              <DesktopDetailsFields
                specs={desktopSpecs}
                onChange={handleDesktopFieldChange}
                errors={errors}
              />
            )}

            {deviceType === "ram" && (
              <RAMDetailsFields
                specs={ramSpecs}
                onChange={handleRAMFieldChange}
                errors={errors}
              />
            )}

            {deviceType === "ssd" && (
              <SSDDetailsFields
                specs={ssdSpecs}
                onChange={handleSSDFieldChange}
                errors={errors}
              />
            )}

            {deviceType === "hdd" && (
              <HDDDetailsFields
                specs={hddSpecs}
                onChange={handleHDDFieldChange}
                errors={errors}
              />
            )}

            {/* Navigation Buttons Row */}
            <div className="flex items-center justify-between pt-8 sm:pt-10 mt-6 border-t border-[#EDF3F9]">
              {/* Back Button */}
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#1880E6] hover:text-[#172337] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] rounded px-2 py-1"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>Back</span>
              </button>

              {/* Continue to Condition Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172337] hover:bg-[#233550] text-white text-[15px] sm:text-[16px] font-bold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172337]/40"
              >
                <span>Continue to Condition</span>
                <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Selected Device Live Summary (33% width) */}
        <div className="lg:col-span-4">
          <DeviceSummaryPanel
            deviceType={deviceType}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            onEditDevice={onBack}
          />
        </div>
      </div>
    </section>
  );
}
