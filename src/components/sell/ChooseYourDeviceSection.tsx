"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { QuoteProgressIndicator } from "./QuoteProgressIndicator";
import { DeviceSelectionCard, DeviceCategory } from "./DeviceSelectionCard";
import { QuoteActionBar } from "./QuoteActionBar";

export const DEVICE_CATEGORIES: DeviceCategory[] = [
  {
    id: "laptop",
    label: "Laptop",
    description: "Apple, Dell, HP & more",
    image: "/images/sell-card-laptop.png",
    imgWidth: 114,
    imgHeight: 82,
  },
  {
    id: "desktop",
    label: "Desktop",
    description: "PCs & workstations",
    image: "/images/sell-card-desktop.png",
    imgWidth: 130,
    imgHeight: 100,
  },
  {
    id: "ram",
    label: "RAM",
    description: "DDR3 / DDR4 / DDR5",
    image: "/images/sell-card-ram.png",
    imgWidth: 135,
    imgHeight: 85,
  },
  {
    id: "ssd",
    label: "SSD",
    description: "SATA / NVMe drives",
    image: "/images/sell-card-ssd.png",
    imgWidth: 135,
    imgHeight: 95,
  },
  {
    id: "hdd",
    label: "HDD",
    description: "Internal & external",
    image: "/images/sell-card-hdd.png",
    imgWidth: 125,
    imgHeight: 105,
  },
];

interface ChooseYourDeviceSectionProps {
  onContinueStep?: (selectedDeviceId: string, brand?: string) => void;
  initialDeviceId?: string;
}

export function ChooseYourDeviceSection({
  onContinueStep,
  initialDeviceId = "laptop",
}: ChooseYourDeviceSectionProps) {
  const searchParams = useSearchParams();
  const [selectedId, setSelectedId] = useState<string>(initialDeviceId);
  const [selectedBrand, setSelectedBrand] = useState<string>("");

  // Handle URL-based preselection (e.g. /sell?device=ram, /sell?category=desktop, /sell?device=laptop&brand=dell)
  useEffect(() => {
    const rawDevice = searchParams.get("device") || searchParams.get("category");
    const rawBrand = searchParams.get("brand");

    if (rawDevice) {
      const normalized = rawDevice.toLowerCase().replace(/s$/, ""); // e.g. "laptops" -> "laptop"
      const matched = DEVICE_CATEGORIES.find(
        (d) => d.id === normalized || d.id === rawDevice.toLowerCase()
      );
      if (matched) {
        setSelectedId(matched.id);
      }
    }

    if (rawBrand) {
      setSelectedBrand(rawBrand);
    }
  }, [searchParams]);

  const selectedDevice = DEVICE_CATEGORIES.find((d) => d.id === selectedId);

  const handleContinue = () => {
    if (onContinueStep && selectedId) {
      onContinueStep(selectedId, selectedBrand);
    }
  };

  return (
    <section
      id="sell-form-card"
      aria-labelledby="choose-device-heading"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 scroll-mt-20 md:scroll-mt-24"
    >
      {/* ============================================================== */}
      {/* UPPER SECTION: Headings + Progress (Left) & Composition (Right)*/}
      {/* ============================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: Eyebrow, Heading, Supporting Copy, Progress */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
            <span
              className="w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337]/90 uppercase font-sans">
              SELL YOURS / STEP 01 OF 05
            </span>
          </div>

          {/* Main Display Headline */}
          <h1
            id="choose-device-heading"
            className="text-[42px] sm:text-[54px] md:text-[62px] lg:text-[70px] xl:text-[76px] font-[900] tracking-[-0.035em] leading-[1.04] mb-4 sm:mb-5"
          >
            <span className="block text-[#172337]">What are you</span>
            <span className="block text-[#42A0E7]">selling today?</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-[#55657B] leading-[1.55] max-w-[500px] mb-7 sm:mb-9 font-normal">
            Choose a category below to request an offer based on your device details.
          </p>

          {/* 5-Step Quotation Progress Indicator */}
          <div className="pt-1">
            <QuoteProgressIndicator currentStep={1} />
          </div>
        </div>

        {/* Right Column: Carefully Composed Device Group Graphic */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end mt-2 lg:mt-0">
          {/* Background Ambient Aura */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] bg-gradient-to-tr from-[#E3EDF7]/60 via-[#EBF3FB]/35 to-transparent rounded-full pointer-events-none -z-10 blur-2xl"
            aria-hidden="true"
          />

          {/* Product Showcase Image */}
          <div className="relative w-full max-w-[520px] flex items-center justify-center">
            <Image
              src="/images/sell-hero-composition.png"
              alt="Laptop Becho - Sell Used Laptops, Desktop PCs, RAM Modules, SSD and HDD in Hyderabad"
              width={520}
              height={300}
              priority
              className="object-contain w-full h-auto pointer-events-none transform transition-transform duration-500 hover:scale-[1.01]"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* FIVE DEVICE SELECTION CARDS ROW                                */}
      {/* ============================================================== */}
      <div
        role="radiogroup"
        aria-label="Device category selection"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 mt-10 sm:mt-12 mb-6"
      >
        {DEVICE_CATEGORIES.map((device) => (
          <DeviceSelectionCard
            key={device.id}
            device={device}
            isSelected={selectedId === device.id}
            onSelect={(id) => setSelectedId(id)}
          />
        ))}
      </div>

      {/* ============================================================== */}
      {/* BOTTOM ACTION BAR (Selected Device + Dynamic Continue + Help) */}
      {/* ============================================================== */}
      <QuoteActionBar
        selectedDeviceLabel={selectedDevice?.label}
        onContinue={handleContinue}
      />
    </section>
  );
}
