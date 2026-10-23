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

interface ReviewDeviceDetailsProps {
  deviceType: DeviceCategoryType;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  onEdit: () => void;
}

interface DetailPair {
  label: string;
  value: string;
}

export function ReviewDeviceDetails({
  deviceType,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
  onEdit,
}: ReviewDeviceDetailsProps) {
  const currentCategory =
    DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Build key-value pairs based on device category
  const col1: DetailPair[] = [];
  const col2: DetailPair[] = [];

  if (deviceType === "laptop") {
    col1.push({ label: "Device Type", value: "Laptop" });
    if (laptopSpecs.brand) col1.push({ label: "Brand", value: laptopSpecs.brand });
    const modelDisplay =
      laptopSpecs.model === "Custom / Other" && laptopSpecs.customModel
        ? laptopSpecs.customModel
        : laptopSpecs.model === "Custom / Other"
        ? ""
        : laptopSpecs.model || laptopSpecs.customModel || "";
    if (modelDisplay) col1.push({ label: "Model", value: modelDisplay });
    if (laptopSpecs.year) col1.push({ label: "Year", value: laptopSpecs.year });

    if (laptopSpecs.screenSize) col2.push({ label: "Screen Size", value: laptopSpecs.screenSize });
    if (laptopSpecs.processor) col2.push({ label: "Processor", value: laptopSpecs.processor });
    if (laptopSpecs.ram) col2.push({ label: "RAM", value: laptopSpecs.ram });
    if (laptopSpecs.storage) col2.push({ label: "Storage", value: laptopSpecs.storage });
    if (laptopSpecs.graphics) col2.push({ label: "Graphics", value: laptopSpecs.graphics });
  } else if (deviceType === "desktop") {
    col1.push({ label: "Device Type", value: "Desktop" });
    if (desktopSpecs.desktopType) col1.push({ label: "Form Factor", value: desktopSpecs.desktopType });
    if (desktopSpecs.brand) col1.push({ label: "Brand", value: desktopSpecs.brand });
    if (desktopSpecs.model) col1.push({ label: "Model", value: desktopSpecs.model });
    if (desktopSpecs.year && desktopSpecs.year !== "Not Sure") col1.push({ label: "Year", value: desktopSpecs.year });

    if (desktopSpecs.processor) col2.push({ label: "Processor", value: desktopSpecs.processor });
    if (desktopSpecs.ram) col2.push({ label: "RAM", value: desktopSpecs.ram });
    if (desktopSpecs.storage) col2.push({ label: "Storage", value: desktopSpecs.storage });
    if (desktopSpecs.graphics) col2.push({ label: "Graphics", value: desktopSpecs.graphics });
  } else if (deviceType === "ram") {
    col1.push({ label: "Component", value: "RAM Memory" });
    if (ramSpecs.generation) col1.push({ label: "Generation", value: ramSpecs.generation });
    if (ramSpecs.capacity) col1.push({ label: "Capacity", value: ramSpecs.capacity });
    if (ramSpecs.quantity) col1.push({ label: "Quantity", value: ramSpecs.quantity });

    if (ramSpecs.formFactor) col2.push({ label: "Form Factor", value: ramSpecs.formFactor });
    if (ramSpecs.brand) col2.push({ label: "Brand", value: ramSpecs.brand });
    if (ramSpecs.speed) col2.push({ label: "Speed", value: ramSpecs.speed });
  } else if (deviceType === "ssd") {
    col1.push({ label: "Component", value: "Solid State Drive (SSD)" });
    if (ssdSpecs.interfaceType) col1.push({ label: "Interface", value: ssdSpecs.interfaceType });
    if (ssdSpecs.capacity) col1.push({ label: "Capacity", value: ssdSpecs.capacity });
    if (ssdSpecs.quantity) col1.push({ label: "Quantity", value: ssdSpecs.quantity });

    if (ssdSpecs.brand) col2.push({ label: "Brand", value: ssdSpecs.brand });
    if (ssdSpecs.model) col2.push({ label: "Model", value: ssdSpecs.model });
    if (ssdSpecs.health) col2.push({ label: "Reported Health", value: ssdSpecs.health });
  } else if (deviceType === "hdd") {
    col1.push({ label: "Component", value: "Hard Disk Drive (HDD)" });
    if (hddSpecs.driveType) col1.push({ label: "Drive Type", value: hddSpecs.driveType });
    if (hddSpecs.capacity) col1.push({ label: "Capacity", value: hddSpecs.capacity });
    if (hddSpecs.quantity) col1.push({ label: "Quantity", value: hddSpecs.quantity });

    if (hddSpecs.brand) col2.push({ label: "Brand", value: hddSpecs.brand });
    if (hddSpecs.model) col2.push({ label: "Series", value: hddSpecs.model });
    if (hddSpecs.interfaceType) col2.push({ label: "Interface", value: hddSpecs.interfaceType });
  }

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
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
          </div>
          <div>
            <h3 className="text-[17px] sm:text-[18px] font-[800] text-[#172337] tracking-tight">
              Device Details
            </h3>
            <p className="text-xs sm:text-[13px] text-[#64748B] font-normal">
              Information about your device.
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
      <div className="pt-5 sm:pt-6 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        {/* Device Image Thumbnail */}
        <div className="w-28 sm:w-32 h-24 sm:h-28 rounded-2xl bg-[#F6F9FC] border border-[#E2EDF7] flex items-center justify-center p-2.5 shrink-0">
          <Image
            src={currentCategory.image}
            alt={currentCategory.label}
            width={110}
            height={85}
            className="object-contain max-h-[75px] w-auto pointer-events-none"
            unoptimized
          />
        </div>

        {/* 2-Column Details Grid */}
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-[13px]">
          {/* Column 1 */}
          <div className="space-y-2.5">
            {col1.map((item) => (
              <div key={item.label} className="flex justify-between items-baseline gap-2">
                <span className="text-[#64748B] font-medium">{item.label}</span>
                <span className="font-bold text-[#172337] text-right">{item.value}</span>
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div className="space-y-2.5">
            {col2.map((item) => (
              <div key={item.label} className="flex justify-between items-baseline gap-2">
                <span className="text-[#64748B] font-medium">{item.label}</span>
                <span className="font-bold text-[#172337] text-right">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
