"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { QuoteProgressIndicator } from "./QuoteProgressIndicator";
import { DeviceSummaryPanel } from "./DeviceSummaryPanel";
import { PreferredContactMethodSelector } from "./forms/PreferredContactMethodSelector";
import { HyderabadAreaSelector } from "./forms/HyderabadAreaSelector";
import {
  DeviceCategoryType,
  LaptopSpecs,
  DesktopSpecs,
  RAMSpecs,
  SSDSpecs,
  HDDSpecs,
  DeviceConditionDraft,
  ContactDraft,
  PreferredContactMethod,
} from "@/types/sell";
import { DEVICE_CATEGORIES } from "./ChooseYourDeviceSection";

interface QuoteContactStepProps {
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  condition: DeviceConditionDraft;
  contact: ContactDraft;
  onUpdateContact: (contact: ContactDraft) => void;
  onBackToCondition: () => void;
  onBackToDetails: () => void;
  onEditDevice: () => void;
  onContinueToReview: () => void;
}

export function QuoteContactStep({
  deviceType,
  selectedBrand,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
  condition,
  contact,
  onUpdateContact,
  onBackToCondition,
  onBackToDetails,
  onEditDevice,
  onContinueToReview,
}: QuoteContactStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const emailInputRef = useRef<HTMLInputElement>(null);

  const currentCategory =
    DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Full Name handler
  const handleFullNameChange = (name: string) => {
    onUpdateContact({
      ...contact,
      fullName: name,
    });
    if (errors.fullName) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.fullName;
        return next;
      });
    }
  };

  // Phone Number handler (cleans to max 10 digits)
  const handlePhoneChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 10);
    onUpdateContact({
      ...contact,
      phoneNumber: cleaned,
    });
    if (errors.phoneNumber) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.phoneNumber;
        return next;
      });
    }
  };

  // Email handler
  const handleEmailChange = (val: string) => {
    onUpdateContact({
      ...contact,
      email: val,
    });
    if (errors.email) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.email;
        return next;
      });
    }
  };

  // Preferred contact method handler
  const handleContactMethodChange = (method: PreferredContactMethod) => {
    onUpdateContact({
      ...contact,
      preferredContactMethod: method,
    });
  };

  // Service area dropdown handler
  const handleServiceAreaChange = (area: string) => {
    onUpdateContact({
      ...contact,
      serviceArea: area,
      // If moving away from Other, clear custom area
      customServiceArea: area === "Other Hyderabad Area" ? contact.customServiceArea : "",
    });
    if (errors.serviceArea) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.serviceArea;
        return next;
      });
    }
  };

  // Custom area handler
  const handleCustomAreaChange = (custom: string) => {
    onUpdateContact({
      ...contact,
      customServiceArea: custom,
    });
    if (errors.customServiceArea) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.customServiceArea;
        return next;
      });
    }
  };

  // Additional address details handler
  const handleAddressDetailsChange = (val: string) => {
    onUpdateContact({
      ...contact,
      additionalAddressDetails: val,
    });
  };

  // Additional notes handler
  const handleNotesChange = (val: string) => {
    onUpdateContact({
      ...contact,
      additionalNotes: val.slice(0, 300),
    });
  };

  // Notice when Email is selected without an email entered
  const handleRequireEmailNotice = () => {
    setErrors((prev) => ({
      ...prev,
      email: "Please enter your email address to select email contact preference",
    }));
    emailInputRef.current?.focus();
  };

  // Validate form on submit
  const handleValidateAndContinue = () => {
    const newErrors: Record<string, string> = {};

    // 1. Full name validation
    if (!contact.fullName.trim()) {
      newErrors.fullName = "Please enter your full name";
    } else if (contact.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter at least 2 characters";
    }

    // 2. Phone number validation (Indian mobile number: 10 digits starting with 6,7,8,9)
    if (!contact.phoneNumber.trim()) {
      newErrors.phoneNumber = "Please enter your mobile phone number";
    } else if (contact.phoneNumber.length !== 10) {
      newErrors.phoneNumber = "Please enter a valid 10-digit mobile number";
    } else if (!/^[6-9]\d{9}$/.test(contact.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid Indian mobile number starting with 6, 7, 8 or 9";
    }

    // 3. Email validation (only if provided)
    if (contact.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contact.email.trim())) {
        newErrors.email = "Please enter a valid email address";
      }
    } else if (contact.preferredContactMethod === "email") {
      newErrors.email = "Email is required when Preferred Contact Method is Email";
    }

    // 4. Service area validation
    if (!contact.serviceArea) {
      newErrors.serviceArea = "Please select your Hyderabad pickup area";
    } else if (contact.serviceArea === "Other Hyderabad Area" && !contact.customServiceArea.trim()) {
      newErrors.customServiceArea = "Please specify your area or locality";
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

    onContinueToReview();
  };

  return (
    <section
      aria-labelledby="contact-step-heading"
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
              SELL YOURS / STEP 04 OF 05
            </span>
          </div>

          {/* Main Display Headline */}
          <h1
            id="contact-step-heading"
            className="text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] xl:text-[72px] font-[900] tracking-[-0.035em] leading-[1.04] mb-3 sm:mb-4"
          >
            <span className="block text-[#172337]">Your details</span>
            <span className="block text-[#42A0E7]">and location.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-[#55657B] leading-[1.55] max-w-[520px] mb-7 sm:mb-8 font-normal">
            Share your contact information and location so we can get in touch with your offer and arrange the pickup.
          </p>

          {/* 5-Step Progress Indicator (Step 04 Active) */}
          <div className="pt-1">
            <QuoteProgressIndicator currentStep={4} />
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
            {/* Background Location Pin Graphic */}
            <div
              className="absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 pointer-events-none select-none opacity-20"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#1880E6]">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
            </div>

            {/* Handwritten annotation overlay */}
            <div
              className="absolute left-0 top-2 sm:top-4 z-10 pointer-events-none select-none text-left"
              aria-hidden="true"
            >
              <div className="text-[14px] sm:text-[15.5px] font-sans font-semibold italic text-[#55657B] leading-tight rotate-[-6deg]">
                Almost done!
                <br />
                We&apos;ll get in touch
                <br />
                <span className="text-[#1880E6] font-bold">soon.</span>
              </div>
              {/* Curved arrow pointing down to phone */}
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
              src="/images/sell-step04-hero.png"
              alt="Laptop Becho Hyderabad Pickup & Contact Service"
              width={460}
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
        {/* Left Column: Contact Details Form (~67% width) */}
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
            {/* Section Header */}
            <div className="mb-6 sm:mb-8 pb-5 border-b border-[#EDF3F9]">
              <h2 className="text-xl sm:text-[22px] font-[800] text-[#172337] tracking-tight">
                Contact Information
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#55657B] mt-1 font-normal">
                We&apos;ll use these details to share your offer and coordinate the pickup.
              </p>
            </div>

            {/* Form Fields Grid */}
            <div className="space-y-5 sm:space-y-6">
              {/* Row 1: Full Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-xs sm:text-[13px] font-bold text-[#172337] mb-1.5 tracking-tight"
                  >
                    Full Name <span className="text-[#E53E3E]">*</span>
                  </label>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={contact.fullName}
                    onChange={(e) => handleFullNameChange(e.target.value)}
                    placeholder="Enter your full name"
                    maxLength={60}
                    className={`w-full px-3.5 sm:px-4 py-3 rounded-xl border bg-white text-sm text-[#172337] placeholder-[#8CA0B4] transition-all duration-200 focus:outline-none ${
                      errors.fullName
                        ? "border-[#E53E3E] ring-2 ring-[#E53E3E]/10"
                        : "border-[#DFEBF6] focus:border-[#1880E6] focus:ring-3 focus:ring-[#1880E6]/15 shadow-sm"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11.5px] font-semibold text-[#E53E3E] mt-1.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone-number"
                    className="block text-xs sm:text-[13px] font-bold text-[#172337] mb-1.5 tracking-tight"
                  >
                    Phone Number <span className="text-[#E53E3E]">*</span>
                  </label>
                  <div className="flex rounded-xl overflow-hidden shadow-sm">
                    {/* Fixed Country Code Box */}
                    <div className="flex items-center justify-center px-3.5 sm:px-4 bg-[#F8FAFD] border border-r-0 border-[#DFEBF6] text-xs sm:text-[13px] font-bold text-[#172337] select-none shrink-0">
                      <span>+91</span>
                    </div>
                    {/* Number Input */}
                    <input
                      id="phone-number"
                      name="phoneNumber"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={contact.phoneNumber}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      placeholder="93926 09751"
                      maxLength={10}
                      className={`flex-1 min-w-0 px-3.5 sm:px-4 py-3 border rounded-r-xl bg-white text-sm text-[#172337] placeholder-[#8CA0B4] transition-all duration-200 focus:outline-none ${
                        errors.phoneNumber
                          ? "border-[#E53E3E] ring-2 ring-[#E53E3E]/10"
                          : "border-[#DFEBF6] focus:border-[#1880E6] focus:ring-3 focus:ring-[#1880E6]/15"
                      }`}
                    />
                  </div>
                  {errors.phoneNumber && (
                    <p className="text-[11.5px] font-semibold text-[#E53E3E] mt-1.5">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email Address & Preferred Contact Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start">
                {/* Email Address (Optional) */}
                <div>
                  <label
                    htmlFor="email-address"
                    className="block text-xs sm:text-[13px] font-bold text-[#172337] mb-1.5 tracking-tight"
                  >
                    Email Address <span className="text-[#8CA0B4] font-normal">(Optional)</span>
                  </label>
                  <input
                    ref={emailInputRef}
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={contact.email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder="Enter your email address"
                    maxLength={80}
                    className={`w-full px-3.5 sm:px-4 py-3 rounded-xl border bg-white text-sm text-[#172337] placeholder-[#8CA0B4] transition-all duration-200 focus:outline-none ${
                      errors.email
                        ? "border-[#E53E3E] ring-2 ring-[#E53E3E]/10"
                        : "border-[#DFEBF6] focus:border-[#1880E6] focus:ring-3 focus:ring-[#1880E6]/15 shadow-sm"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11.5px] font-semibold text-[#E53E3E] mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <PreferredContactMethodSelector
                    value={contact.preferredContactMethod}
                    onChange={handleContactMethodChange}
                    hasEmail={contact.email.trim().length > 0}
                    onRequireEmailNotice={handleRequireEmailNotice}
                  />
                </div>
              </div>

              {/* Row 3: Pickup Location (Hyderabad) & Additional Address Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start pt-1">
                {/* Pickup Location Dropdown */}
                <div>
                  <HyderabadAreaSelector
                    value={contact.serviceArea}
                    onChange={handleServiceAreaChange}
                    customArea={contact.customServiceArea}
                    onChangeCustomArea={handleCustomAreaChange}
                    error={errors.serviceArea}
                    customError={errors.customServiceArea}
                  />
                </div>

                {/* Additional Address Details */}
                <div>
                  <label
                    htmlFor="additional-address"
                    className="block text-xs sm:text-[13px] font-bold text-[#172337] mb-1.5 tracking-tight"
                  >
                    Additional Address Details <span className="text-[#8CA0B4] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="additional-address"
                    name="additionalAddress"
                    type="text"
                    value={contact.additionalAddressDetails}
                    onChange={(e) => handleAddressDetailsChange(e.target.value)}
                    placeholder="Apartment, landmark or other details"
                    maxLength={100}
                    className="w-full px-3.5 sm:px-4 py-3 rounded-xl border border-[#DFEBF6] bg-white text-sm text-[#172337] placeholder-[#8CA0B4] transition-all duration-200 focus:outline-none focus:border-[#1880E6] focus:ring-3 focus:ring-[#1880E6]/15 shadow-sm"
                  />
                </div>
              </div>

              {/* Row 4: Any Additional Information? (Optional) */}
              <div className="pt-1">
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="additional-notes"
                    className="text-xs sm:text-[13px] font-bold text-[#172337] tracking-tight"
                  >
                    Any Additional Information? <span className="text-[#8CA0B4] font-normal">(Optional)</span>
                  </label>
                  <span className="text-[11px] text-[#8CA0B4] font-mono">
                    {contact.additionalNotes.length}/300
                  </span>
                </div>
                <textarea
                  id="additional-notes"
                  name="additionalNotes"
                  rows={3}
                  value={contact.additionalNotes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  placeholder="Tell us anything else about your device, pickup timing or special instructions."
                  maxLength={300}
                  className="w-full px-3.5 sm:px-4 py-3 rounded-xl border border-[#DFEBF6] bg-white text-sm text-[#172337] placeholder-[#8CA0B4] transition-all duration-200 focus:outline-none focus:border-[#1880E6] focus:ring-3 focus:ring-[#1880E6]/15 resize-none shadow-sm"
                />
              </div>

              {/* Privacy Notice */}
              <div className="pt-2 text-xs text-[#64748B] flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-[#1880E6] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>
                  We&apos;ll use your details to respond to this selling enquiry. View our{" "}
                  <Link href="/help" className="text-[#1880E6] underline hover:text-[#172337]">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </div>
            </div>

            {/* Navigation Buttons Row */}
            <div className="flex items-center justify-between pt-8 sm:pt-10 mt-8 border-t border-[#EDF3F9]">
              {/* Back to Step 03 Button */}
              <button
                type="button"
                onClick={onBackToCondition}
                className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#1880E6] hover:text-[#172337] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] rounded px-2 py-1"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>Back</span>
              </button>

              {/* Continue to Review Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172337] hover:bg-[#233550] text-white text-[15px] sm:text-[16px] font-bold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172337]/40"
              >
                <span>Continue to Review</span>
                <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Device Summary (~33% width) */}
        <div className="lg:col-span-4">
          <DeviceSummaryPanel
            deviceType={deviceType}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            condition={condition}
            currentStepNumber={4}
            title="Your Device Details"
            onEditDevice={onEditDevice}
            onEditDetails={onBackToDetails}
            onEditCondition={onBackToCondition}
          />
        </div>
      </div>
    </section>
  );
}
