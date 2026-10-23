"use client";

import React from "react";
import { PhysicalCondition, DeviceCategoryType } from "@/types/sell";

interface ConditionOption {
  id: PhysicalCondition;
  title: string;
  description: string;
}

const CONDITION_OPTIONS: ConditionOption[] = [
  {
    id: "excellent",
    title: "Excellent",
    description: "Like new, minimal signs of use",
  },
  {
    id: "good",
    title: "Good",
    description: "Normal signs of use",
  },
  {
    id: "fair",
    title: "Fair",
    description: "Noticeable wear and tear",
  },
  {
    id: "poor",
    title: "Poor",
    description: "Visible damage (scratches, dents, etc.)",
  },
];

function ConditionArtwork({
  condition,
  deviceType = "laptop",
}: {
  condition: PhysicalCondition;
  deviceType?: DeviceCategoryType;
}) {
  switch (condition) {
    case "excellent":
      return (
        <div className="w-full h-20 sm:h-22 flex items-center justify-center p-1">
          <svg
            className="w-24 h-16 sm:w-28 sm:h-20 drop-shadow-sm"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Pristine Open Screen */}
            <rect x="22" y="10" width="76" height="50" rx="3.5" fill="#172337" stroke="#334155" strokeWidth="1.5" />
            <rect x="26" y="14" width="68" height="42" rx="2" fill="url(#screenGradExcellent)" />
            {/* Screen Wallpaper Bloom */}
            <circle cx="60" cy="35" r="16" fill="#42A0E7" fillOpacity="0.45" filter="blur(4px)" />
            <path d="M48 44 C 54 30, 66 32, 72 44" stroke="#A0CBEB" strokeWidth="2.5" strokeLinecap="round" />
            {/* Sleek Base */}
            <path d="M12 62 L108 62 L102 68 L18 68 Z" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />
            <rect x="52" y="62" width="16" height="2" rx="1" fill="#CBD5E1" />
            <defs>
              <linearGradient id="screenGradExcellent" x1="26" y1="14" x2="94" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0F172A" />
                <stop offset="0.5" stopColor="#1E293B" />
                <stop offset="1" stopColor="#0284C7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case "good":
      return (
        <div className="w-full h-20 sm:h-22 flex items-center justify-center p-1">
          <svg
            className="w-24 h-16 sm:w-28 sm:h-20 drop-shadow-sm"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Normal Used Laptop Display */}
            <rect x="24" y="12" width="72" height="48" rx="3.5" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
            <rect x="28" y="16" width="64" height="40" rx="2" fill="url(#screenGradGood)" />
            <path d="M40 38 Q 60 22, 80 38" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" />
            {/* Laptop Base with Trackpad notch */}
            <path d="M14 62 L106 62 L100 68 L20 68 Z" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />
            <rect x="53" y="62.5" width="14" height="1.8" rx="0.9" fill="#CBD5E1" />
            <defs>
              <linearGradient id="screenGradGood" x1="28" y1="16" x2="92" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0B132B" />
                <stop offset="1" stopColor="#1C2D42" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case "fair":
      return (
        <div className="w-full h-20 sm:h-22 flex items-center justify-center p-1">
          <svg
            className="w-24 h-16 sm:w-28 sm:h-20 drop-shadow-sm"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Noticeable Wear Laptop */}
            <rect x="25" y="13" width="70" height="47" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
            <rect x="29" y="17" width="62" height="39" rx="1.5" fill="#141E2E" />
            {/* Subtle wear marks on bezel and base */}
            <line x1="33" y1="15" x2="38" y2="15" stroke="#94A3B8" strokeWidth="0.8" strokeLinecap="round" />
            <path d="M16 62 L104 62 L98 68 L22 68 Z" fill="#8292A2" stroke="#64748B" strokeWidth="1" />
            {/* Palmrest wear indicator */}
            <rect x="30" y="63.5" width="8" height="2" rx="0.5" fill="#6B7D90" />
            <rect x="82" y="63.5" width="8" height="2" rx="0.5" fill="#6B7D90" />
            <rect x="54" y="62.5" width="12" height="1.8" rx="0.9" fill="#B0C2D4" />
          </svg>
        </div>
      );

    case "poor":
      return (
        <div className="w-full h-20 sm:h-22 flex items-center justify-center p-1">
          <svg
            className="w-24 h-16 sm:w-28 sm:h-20 drop-shadow-sm"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Laptop Back Lid View with Scratches / Dents */}
            <rect x="26" y="14" width="68" height="46" rx="4" fill="#64748B" stroke="#475569" strokeWidth="1.5" />
            {/* Center Logo Area */}
            <circle cx="60" cy="37" r="5" fill="#475569" fillOpacity="0.6" />
            {/* Visible Scratch 1 */}
            <path d="M38 24 L48 30 L54 28" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
            {/* Visible Scratch 2 */}
            <path d="M68 44 L78 50" stroke="#CBD5E1" strokeWidth="1.4" strokeLinecap="round" />
            {/* Dent Mark */}
            <ellipse cx="80" cy="26" rx="3.5" ry="2" fill="#334155" fillOpacity="0.4" stroke="#94A3B8" strokeWidth="0.8" />
            {/* Bottom Lip */}
            <path d="M16 62 L104 62 L98 68 L22 68 Z" fill="#64748B" stroke="#475569" strokeWidth="1" />
          </svg>
        </div>
      );

    default:
      return null;
  }
}

interface PhysicalConditionSelectorProps {
  deviceType?: DeviceCategoryType;
  value: PhysicalCondition;
  onChange: (condition: PhysicalCondition) => void;
  error?: string;
}

export function PhysicalConditionSelector({
  deviceType = "laptop",
  value,
  onChange,
  error,
}: PhysicalConditionSelectorProps) {
  return (
    <div className="w-full pt-6 sm:pt-7">
      {/* Section Header */}
      <div className="mb-3.5">
        <div className="flex items-center gap-1.5">
          <h3 className="text-[17px] sm:text-[18px] font-[800] text-[#172337] tracking-tight">
            Physical Condition
          </h3>
          <span className="text-[#E63946] font-bold text-sm" title="Required">
            *
          </span>
        </div>
        <p className="text-xs sm:text-[13px] text-[#55657B] mt-0.5">
          Select the description that best matches your device.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div
        role="radiogroup"
        aria-label="Physical condition"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5"
      >
        {CONDITION_OPTIONS.map((option) => {
          const isSelected = value === option.id;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.id)}
              className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] relative group ${
                isSelected
                  ? "bg-[#F0F7FD] border-[#1880E6] ring-1 ring-[#1880E6]/30 shadow-sm"
                  : "bg-white border-[#DFEBF6] hover:border-[#BBD8F0] hover:bg-[#FAFDFE]"
              }`}
            >
              {/* Radio Indicator top left */}
              <div className="w-full flex items-center justify-between mb-1">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                    isSelected
                      ? "border-[#1880E6] bg-[#1880E6]"
                      : "border-[#CBD5E1] bg-white group-hover:border-[#94A3B8]"
                  }`}
                >
                  {isSelected && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white shadow-xs" />
                  )}
                </div>
              </div>

              {/* Artwork Container */}
              <div className="my-1.5 flex items-center justify-center">
                <ConditionArtwork condition={option.id} deviceType={deviceType} />
              </div>

              {/* Title & Description */}
              <div className="text-center w-full mt-1">
                <span className="block text-[14px] font-[800] text-[#172337] leading-tight">
                  {option.title}
                </span>
                <span className="block text-[11px] sm:text-[11.5px] text-[#64748B] mt-1 leading-snug">
                  {option.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Error message */}
      {error && (
        <p className="text-xs text-[#E63946] mt-2 font-medium animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
}
