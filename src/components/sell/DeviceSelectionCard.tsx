"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Check } from "@/components/Icons";

export interface DeviceCategory {
  id: string;
  label: string;
  description: string;
  image: string;
  imgWidth: number;
  imgHeight: number;
}

interface DeviceSelectionCardProps {
  device: DeviceCategory;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function DeviceSelectionCard({
  device,
  isSelected,
  onSelect,
}: DeviceSelectionCardProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(device.id);
    }
  };

  return (
    <div
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onClick={() => onSelect(device.id)}
      onKeyDown={handleKeyDown}
      className={`group relative rounded-[18px] sm:rounded-[20px] p-3.5 sm:p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] focus-visible:ring-offset-2 ${
        isSelected
          ? "bg-[#F0F6FC] border-2 border-[#1880E6] shadow-[0_4px_18px_rgba(24,128,230,0.12)]"
          : "bg-white border border-[#E2EDF7] hover:border-[#CBD5E1] hover:bg-[#FAFCFE] shadow-[0_2px_10px_rgba(23,35,55,0.03)] hover:shadow-md"
      }`}
    >
      {/* Top Right Selected Check Badge */}
      {isSelected && (
        <div
          className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#1880E6] text-white flex items-center justify-center shadow-xs"
          aria-hidden="true"
        >
          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white stroke-[3]" />
        </div>
      )}

      {/* Device Realistic Image Container */}
      <div className="h-[75px] sm:h-[105px] w-full flex items-center justify-center pt-1 pb-1.5 sm:pb-2">
        <Image
          src={device.image}
          alt={`${device.label} hardware category`}
          width={device.imgWidth}
          height={device.imgHeight}
          className="object-contain max-h-[68px] sm:max-h-[95px] w-auto pointer-events-none transition-transform duration-200 group-hover:scale-[1.03]"
          unoptimized
          priority
        />
      </div>

      {/* Card Info & Arrow Action */}
      <div className="mt-1 sm:mt-2">
        <h3 className="font-[800] text-[15.5px] sm:text-[18px] text-[#172337] tracking-tight">
          {device.label}
        </h3>
        <p className="text-[11.5px] sm:text-[13px] text-[#64748B] mt-0.5 leading-snug line-clamp-1 sm:line-clamp-none">
          {device.description}
        </p>

        {/* Small Bottom-Left Arrow Circle */}
        <div
          className={`mt-2.5 sm:mt-4 w-6 h-6 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
            isSelected
              ? "border-[#BBD8F0] bg-white text-[#1880E6]"
              : "border-[#E2EDF7] bg-[#FAFCFE] text-[#64748B] group-hover:border-[#1880E6] group-hover:text-[#1880E6] group-hover:bg-white"
          }`}
          aria-hidden="true"
        >
          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
      </div>
    </div>
  );
}
