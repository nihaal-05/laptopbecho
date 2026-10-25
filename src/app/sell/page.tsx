"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import {
  ChooseYourDeviceSection,
  DEVICE_CATEGORIES,
} from "@/components/sell/ChooseYourDeviceSection";
import { DeviceDetailsStep } from "@/components/sell/DeviceDetailsStep";
import { DeviceConditionStep } from "@/components/sell/DeviceConditionStep";
import { QuoteContactStep } from "@/components/sell/QuoteContactStep";
import { QuoteReviewStep } from "@/components/sell/QuoteReviewStep";
import { QuoteProgressIndicator } from "@/components/sell/QuoteProgressIndicator";
import {
  DeviceCategoryType,
  LaptopSpecs,
  DesktopSpecs,
  RAMSpecs,
  SSDSpecs,
  HDDSpecs,
  DeviceConditionDraft,
  ContactDraft,
  initialLaptopSpecs,
  initialDesktopSpecs,
  initialRAMSpecs,
  initialSSDSpecs,
  initialHDDSpecs,
  initialConditionDraft,
  initialContactDraft,
} from "@/types/sell";
import { ArrowLeft, CheckCircle } from "@/components/Icons";

function SellPageContent() {
  const searchParams = useSearchParams();

  // Multi-step journey state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedDeviceId, setSelectedDeviceId] = useState<DeviceCategoryType>("laptop");
  const [selectedBrand, setSelectedBrand] = useState<string>("");

  // Step 02 Draft Specifications Persistence
  const [laptopSpecs, setLaptopSpecs] = useState<LaptopSpecs>(initialLaptopSpecs);
  const [desktopSpecs, setDesktopSpecs] = useState<DesktopSpecs>(initialDesktopSpecs);
  const [ramSpecs, setRAMSpecs] = useState<RAMSpecs>(initialRAMSpecs);
  const [ssdSpecs, setSSDSpecs] = useState<SSDSpecs>(initialSSDSpecs);
  const [hddSpecs, setHDDSpecs] = useState<HDDSpecs>(initialHDDSpecs);

  // Step 03 Draft Condition Assessment Persistence
  const [condition, setCondition] = useState<DeviceConditionDraft>(initialConditionDraft);

  // Step 04 Draft Contact & Service Area Persistence
  const [contact, setContact] = useState<ContactDraft>(initialContactDraft);

  // Sync URL query params on initial load
  useEffect(() => {
    const rawDevice = searchParams.get("device") || searchParams.get("category");
    const rawBrand = searchParams.get("brand");
    const rawStep = searchParams.get("step");
    const rawCondition = searchParams.get("condition");

    if (rawDevice) {
      const normalized = rawDevice.toLowerCase().replace(/s$/, "") as DeviceCategoryType;
      const valid = ["laptop", "desktop", "ram", "ssd", "hdd"].includes(normalized);
      if (valid) {
        setSelectedDeviceId(normalized);
      }
    }

    if (rawBrand) {
      const brandLower = rawBrand.toLowerCase().replace(/[-_]/g, " ").trim();
      const canonicalBrandMap: Record<string, string> = {
        apple: "Apple",
        dell: "Dell",
        hp: "HP",
        lenovo: "Lenovo",
        asus: "ASUS",
        acer: "Acer",
        msi: "MSI",
        samsung: "Samsung",
        microsoft: "Microsoft",
        lg: "LG",
        "custom built": "Custom Built",
      };
      const formattedBrand =
        canonicalBrandMap[brandLower] ||
        rawBrand.charAt(0).toUpperCase() + rawBrand.slice(1).toLowerCase();

      setSelectedBrand(formattedBrand);
      setLaptopSpecs((prev) => ({
        ...prev,
        brand: prev.brand || formattedBrand,
      }));
      setDesktopSpecs((prev) => ({
        ...prev,
        brand: prev.brand || formattedBrand,
      }));

      // If brand was passed, advance to Step 2 unless step 1 was explicitly specified
      if (!rawStep || rawStep === "2") {
        setCurrentStep(2);
      }
    }

    // Condition Preselection Support from Quote Popup
    if (rawCondition) {
      const condLower = rawCondition.toLowerCase();
      if (condLower === "excellent" || condLower === "like-new" || condLower === "flawless") {
        setCondition((prev) => ({
          ...prev,
          workingStatus: prev.workingStatus || "fully-working",
          physicalCondition: prev.physicalCondition || "excellent",
        }));
      } else if (condLower === "good" || condLower === "working") {
        setCondition((prev) => ({
          ...prev,
          workingStatus: prev.workingStatus || "fully-working",
          physicalCondition: prev.physicalCondition || "good",
        }));
      } else if (condLower === "flawed" || condLower === "fair" || condLower === "minor-issues") {
        setCondition((prev) => ({
          ...prev,
          workingStatus: prev.workingStatus || "minor-issues",
          physicalCondition: prev.physicalCondition || "fair",
        }));
      } else if (condLower === "dead" || condLower === "poor" || condLower === "not-working") {
        setCondition((prev) => ({
          ...prev,
          workingStatus: prev.workingStatus || "not-working",
          physicalCondition: prev.physicalCondition || "poor",
        }));
      }
    }

    if (rawStep && ["1", "2", "3", "4", "5"].includes(rawStep)) {
      setCurrentStep(parseInt(rawStep, 10));
    }
  }, [searchParams]);

  // Stable reference to track initial render
  const isFirstRender = useRef(true);

  // Position the quotation form step comfortably below the sticky navbar upon step change
  useEffect(() => {
    // Skip on initial page load so user starts naturally at top of /sell or preselected route
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const frameId = requestAnimationFrame(() => {
      // Find the active step's form card
      const formCard = document.getElementById("sell-form-card");
      if (!formCard) return;

      // Mobile sticky navbar is ~66px; desktop is ~75-85px
      const isMobile = window.innerWidth < 768;
      const navOffset = isMobile ? 80 : 105;
      const rect = formCard.getBoundingClientRect();

      // If the form card top is already comfortably positioned below the navbar, avoid redundant scroll
      const isComfortablyVisible = rect.top >= navOffset - 25 && rect.top <= navOffset + 120;
      if (isComfortablyVisible) {
        return;
      }

      // Calculate target position so the form card heading aligns comfortably below the sticky navbar
      const targetY = rect.top + window.pageYOffset - navOffset;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: "smooth",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [currentStep]);

  // Transition from Step 01 to Step 02
  const handleContinueFromStep01 = (deviceId: string, brand?: string) => {
    const validId = (deviceId || "laptop") as DeviceCategoryType;
    setSelectedDeviceId(validId);

    if (brand) {
      setSelectedBrand(brand);
      if (validId === "laptop") {
        setLaptopSpecs((prev) => ({ ...prev, brand: prev.brand || brand }));
      } else if (validId === "desktop") {
        setDesktopSpecs((prev) => ({ ...prev, brand: prev.brand || brand }));
      }
    }

    setCurrentStep(2);
  };

  // Back to Step 01 (preserving draft)
  const handleBackToStep01 = () => {
    setCurrentStep(1);
  };

  // Transition from Step 02 to Step 03
  const handleContinueToStep03 = () => {
    setCurrentStep(3);
  };

  // Back to Step 02 (preserving draft)
  const handleBackToStep02 = () => {
    setCurrentStep(2);
  };

  // Transition from Step 03 to Step 04
  const handleContinueToStep04 = () => {
    setCurrentStep(4);
  };

  // Back to Step 03 (preserving draft)
  const handleBackToStep03 = () => {
    setCurrentStep(3);
  };

  // Transition from Step 04 to Step 05
  const handleContinueToStep05 = () => {
    setCurrentStep(5);
  };

  // Back to Step 04 (preserving draft)
  const handleBackToStep04 = () => {
    setCurrentStep(4);
  };

  const selectedCategoryObj =
    DEVICE_CATEGORIES.find((d) => d.id === selectedDeviceId) || DEVICE_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      {/* Global Navbar with Sell Yours highlighted */}
      <Navbar />

      {/* Main Quotation Experience */}
      <main className="flex-1 w-full pb-24 sm:pb-16">
        <div key={currentStep} className="w-full animate-fade-in">
          {/* Step 01: Choose Your Device */}
          {currentStep === 1 && (
            <ChooseYourDeviceSection
              initialDeviceId={selectedDeviceId}
              onContinueStep={handleContinueFromStep01}
            />
          )}

        {/* Step 02: Device Details */}
        {currentStep === 2 && (
          <DeviceDetailsStep
            deviceType={selectedDeviceId}
            selectedBrand={selectedBrand}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            onUpdateLaptopSpecs={setLaptopSpecs}
            onUpdateDesktopSpecs={setDesktopSpecs}
            onUpdateRAMSpecs={setRAMSpecs}
            onUpdateSSDSpecs={setSSDSpecs}
            onUpdateHDDSpecs={setHDDSpecs}
            onBack={handleBackToStep01}
            onContinue={handleContinueToStep03}
          />
        )}

        {/* Step 03: Device Condition Assessment */}
        {currentStep === 3 && (
          <DeviceConditionStep
            deviceType={selectedDeviceId}
            selectedBrand={selectedBrand}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            condition={condition}
            onUpdateCondition={setCondition}
            onBackToDetails={handleBackToStep02}
            onEditDevice={handleBackToStep01}
            onContinueToContact={handleContinueToStep04}
          />
        )}

        {/* Step 04: Contact Details & Hyderabad Service Area */}
        {currentStep === 4 && (
          <QuoteContactStep
            deviceType={selectedDeviceId}
            selectedBrand={selectedBrand}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            condition={condition}
            contact={contact}
            onUpdateContact={setContact}
            onBackToCondition={handleBackToStep03}
            onBackToDetails={handleBackToStep02}
            onEditDevice={handleBackToStep01}
            onContinueToReview={handleContinueToStep05}
          />
        )}

        {/* Step 05: Review & Submit */}
        {currentStep === 5 && (
          <QuoteReviewStep
            deviceType={selectedDeviceId}
            selectedBrand={selectedBrand}
            laptopSpecs={laptopSpecs}
            desktopSpecs={desktopSpecs}
            ramSpecs={ramSpecs}
            ssdSpecs={ssdSpecs}
            hddSpecs={hddSpecs}
            condition={condition}
            contact={contact}
            onBackToContact={handleBackToStep04}
            onEditCondition={handleBackToStep03}
            onEditDetails={handleBackToStep02}
            onEditDevice={handleBackToStep01}
          />
        )}
        </div>
      </main>

      {/* Global SEO Footer */}
      <PremiumFooter />
    </div>
  );
}

export default function SellPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFD] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#1880E6] border-t-transparent animate-spin" />
        </div>
      }
    >
      <SellPageContent />
    </Suspense>
  );
}

