"use client";

import React from "react";
import Image from "next/image";
import {
  DeviceCategoryType,
  LaptopSpecs,
  DesktopSpecs,
  RAMSpecs,
  SSDSpecs,
  HDDSpecs,
} from "@/types/sell";
import { DEVICE_CATEGORIES } from "../ChooseYourDeviceSection";

interface SubmittedDeviceSummaryProps {
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
}

interface SpecItem {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export function SubmittedDeviceSummary({
  deviceType,
  selectedBrand,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
}: SubmittedDeviceSummaryProps) {
  const currentCategory =
    DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Derive display titles
  let title = currentCategory.label;
  let subtitle = "";

  if (deviceType === "laptop") {
    const brand = laptopSpecs.brand || selectedBrand || "";
    const model =
      laptopSpecs.model === "Custom / Other" && laptopSpecs.customModel
        ? laptopSpecs.customModel
        : laptopSpecs.model || "";
    subtitle = brand && model ? `${brand} ${model}` : brand || model || "Custom Laptop";
  } else if (deviceType === "desktop") {
    const brand = desktopSpecs.brand || selectedBrand || "";
    const model = desktopSpecs.model || "";
    subtitle = brand && model ? `${brand} ${model}` : brand || model || "Desktop PC";
  } else if (deviceType === "ram") {
    subtitle = `${ramSpecs.brand || ""} ${ramSpecs.capacity || ""} ${ramSpecs.generation || ""}`.trim();
  } else if (deviceType === "ssd") {
    subtitle = `${ssdSpecs.brand || ""} ${ssdSpecs.capacity || ""} ${ssdSpecs.interfaceType || ""}`.trim();
  } else if (deviceType === "hdd") {
    subtitle = `${hddSpecs.brand || ""} ${hddSpecs.capacity || ""} ${hddSpecs.driveType || ""}`.trim();
  }

  // Common SVG Icons for specs
  const TagIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8 8a2 2 0 0 0 2.828 0l7.172-7.172a2 2 0 0 0 0-2.828l-8-8z" />
      <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
    </svg>
  );

  const LaptopIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="12" x="3" y="4" rx="2" />
      <line x1="2" x2="22" y1="20" y2="20" />
    </svg>
  );

  const CalendarIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );

  const ScreenIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  );

  const CpuIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="12" height="12" x="6" y="6" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      <path d="M10 10h4v4h-4z" />
    </svg>
  );

  const RamIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="8" x="2" y="8" rx="1.5" />
      <path d="M6 16v2M10 16v2M14 16v2M18 16v2" />
      <circle cx="6" cy="12" r="1" fill="currentColor" />
      <circle cx="10" cy="12" r="1" fill="currentColor" />
      <circle cx="14" cy="12" r="1" fill="currentColor" />
      <circle cx="18" cy="12" r="1" fill="currentColor" />
    </svg>
  );

  const StorageIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );

  const GraphicsIcon = (
    <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="M7 15l3-3 2 2 4-5" />
      <circle cx="8" cy="9" r="1" fill="currentColor" />
    </svg>
  );

  // Build key-value specifications pairs based on device category
  const col1: SpecItem[] = [];
  const col2: SpecItem[] = [];

  if (deviceType === "laptop") {
    if (laptopSpecs.brand) {
      col1.push({ label: "Brand", value: laptopSpecs.brand, icon: TagIcon });
    }
    const modelStr =
      laptopSpecs.model === "Custom / Other" && laptopSpecs.customModel
        ? laptopSpecs.customModel
        : laptopSpecs.model === "Custom / Other"
        ? ""
        : laptopSpecs.model || laptopSpecs.customModel || "";
    if (modelStr) {
      col1.push({ label: "Model", value: modelStr, icon: LaptopIcon });
    }
    if (laptopSpecs.year) {
      col1.push({ label: "Year", value: laptopSpecs.year, icon: CalendarIcon });
    }
    if (laptopSpecs.screenSize) {
      col1.push({ label: "Screen Size", value: laptopSpecs.screenSize, icon: ScreenIcon });
    }

    if (laptopSpecs.processor) {
      col2.push({ label: "Processor", value: laptopSpecs.processor, icon: CpuIcon });
    }
    if (laptopSpecs.ram) {
      col2.push({ label: "RAM", value: laptopSpecs.ram, icon: RamIcon });
    }
    if (laptopSpecs.storage) {
      col2.push({ label: "Storage", value: laptopSpecs.storage, icon: StorageIcon });
    }
    if (laptopSpecs.graphics) {
      col2.push({ label: "Graphics", value: laptopSpecs.graphics, icon: GraphicsIcon });
    }
  } else if (deviceType === "desktop") {
    if (desktopSpecs.brand) col1.push({ label: "Brand", value: desktopSpecs.brand, icon: TagIcon });
    if (desktopSpecs.model) col1.push({ label: "Model", value: desktopSpecs.model, icon: LaptopIcon });
    if (desktopSpecs.desktopType) col1.push({ label: "Type", value: desktopSpecs.desktopType, icon: ScreenIcon });
    if (desktopSpecs.year) col1.push({ label: "Year", value: desktopSpecs.year, icon: CalendarIcon });

    if (desktopSpecs.processor) col2.push({ label: "Processor", value: desktopSpecs.processor, icon: CpuIcon });
    if (desktopSpecs.ram) col2.push({ label: "RAM", value: desktopSpecs.ram, icon: RamIcon });
    if (desktopSpecs.storage) col2.push({ label: "Storage", value: desktopSpecs.storage, icon: StorageIcon });
    if (desktopSpecs.graphics) col2.push({ label: "Graphics", value: desktopSpecs.graphics, icon: GraphicsIcon });
  } else if (deviceType === "ram") {
    if (ramSpecs.brand) col1.push({ label: "Brand", value: ramSpecs.brand, icon: TagIcon });
    if (ramSpecs.generation) col1.push({ label: "Generation", value: ramSpecs.generation, icon: RamIcon });
    if (ramSpecs.capacity) col1.push({ label: "Capacity", value: ramSpecs.capacity, icon: StorageIcon });
    if (ramSpecs.formFactor) col2.push({ label: "Module Type", value: ramSpecs.formFactor, icon: ScreenIcon });
    if (ramSpecs.quantity) col2.push({ label: "Quantity", value: `${ramSpecs.quantity} Module(s)`, icon: TagIcon });
    if (ramSpecs.speed) col2.push({ label: "Speed", value: ramSpecs.speed, icon: CpuIcon });
  } else if (deviceType === "ssd") {
    if (ssdSpecs.brand) col1.push({ label: "Brand", value: ssdSpecs.brand, icon: TagIcon });
    if (ssdSpecs.capacity) col1.push({ label: "Capacity", value: ssdSpecs.capacity, icon: StorageIcon });
    if (ssdSpecs.interfaceType) col1.push({ label: "Interface", value: ssdSpecs.interfaceType, icon: CpuIcon });
    if (ssdSpecs.model) col2.push({ label: "Model", value: ssdSpecs.model, icon: LaptopIcon });
    if (ssdSpecs.quantity) col2.push({ label: "Quantity", value: ssdSpecs.quantity, icon: TagIcon });
  } else if (deviceType === "hdd") {
    if (hddSpecs.brand) col1.push({ label: "Brand", value: hddSpecs.brand, icon: TagIcon });
    if (hddSpecs.capacity) col1.push({ label: "Capacity", value: hddSpecs.capacity, icon: StorageIcon });
    if (hddSpecs.driveType) col1.push({ label: "Drive Type", value: hddSpecs.driveType, icon: StorageIcon });
    if (hddSpecs.model) col2.push({ label: "Model", value: hddSpecs.model, icon: LaptopIcon });
    if (hddSpecs.interfaceType) col2.push({ label: "Interface", value: hddSpecs.interfaceType, icon: CpuIcon });
    if (hddSpecs.quantity) col2.push({ label: "Quantity", value: hddSpecs.quantity, icon: TagIcon });
  }

  return (
    <div className="flex flex-col justify-between h-full">
      {/* Top Header: Device Thumbnail + Names */}
      <div className="flex items-center gap-4 sm:gap-6 mb-6">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#F6F9FC] border border-[#E3EDF7]/70 p-2 flex items-center justify-center shrink-0 shadow-inner">
          <Image
            src={currentCategory.image}
            alt={currentCategory.label}
            width={currentCategory.imgWidth}
            height={currentCategory.imgHeight}
            className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform duration-300 hover:scale-105"
            priority
          />
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-[900] text-[#172337] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-[15px] font-medium text-[#506176] mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Specifications 2-Column Grid matching reference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-3.5 pt-5 border-t border-[#EDF3F9]">
        {/* Column 1 */}
        <div className="space-y-3">
          {col1.map((spec) => (
            <div key={spec.label} className="flex items-center gap-2.5 text-xs sm:text-[13px]">
              <div className="shrink-0 flex items-center justify-center w-5 h-5 text-[#1880E6]">
                {spec.icon}
              </div>
              <span className="text-[#64748B] font-normal w-20 sm:w-24 shrink-0">
                {spec.label}
              </span>
              <span className="text-[#172337] font-semibold truncate">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Column 2 */}
        <div className="space-y-3">
          {col2.map((spec) => (
            <div key={spec.label} className="flex items-center gap-2.5 text-xs sm:text-[13px]">
              <div className="shrink-0 flex items-center justify-center w-5 h-5 text-[#1880E6]">
                {spec.icon}
              </div>
              <span className="text-[#64748B] font-normal w-20 sm:w-24 shrink-0">
                {spec.label}
              </span>
              <span className="text-[#172337] font-semibold truncate">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
