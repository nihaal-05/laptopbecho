"use client";

import React from "react";
import { WorkingStatus } from "@/types/sell";

interface WorkingStatusOption {
  id: WorkingStatus;
  title: string;
  description: string;
}

const WORKING_STATUS_OPTIONS: WorkingStatusOption[] = [
  {
    id: "fully-working",
    title: "Fully working",
    description: "No issues, everything works",
  },
  {
    id: "minor-issues",
    title: "Works with minor issues",
    description: "Small problems, still usable",
  },
  {
    id: "not-working",
    title: "Not working",
    description: "Major issues or won't turn on",
  },
];

interface WorkingStatusSelectorProps {
  deviceLabel?: string;
  value: WorkingStatus;
  onChange: (status: WorkingStatus) => void;
  error?: string;
}

export function WorkingStatusSelector({
  deviceLabel = "laptop",
  value,
  onChange,
  error,
}: WorkingStatusSelectorProps) {
  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="mb-3.5">
        <div className="flex items-center gap-1.5">
          <h3 className="text-[17px] sm:text-[18px] font-[800] text-[#172337] tracking-tight">
            Device Working Status
          </h3>
          <span className="text-[#E63946] font-bold text-sm" title="Required">
            *
          </span>
        </div>
        <p className="text-xs sm:text-[13px] text-[#55657B] mt-0.5">
          Let us know if your {deviceLabel.toLowerCase()} is working properly.
        </p>
      </div>

      {/* Radio Cards Grid */}
      <div
        role="radiogroup"
        aria-label="Device working status"
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        {WORKING_STATUS_OPTIONS.map((option) => {
          const isSelected = value === option.id;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-3.5 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] ${
                isSelected
                  ? "bg-[#F0F7FD] border-[#1880E6] ring-1 ring-[#1880E6]/30 shadow-sm"
                  : "bg-white border-[#DFEBF6] hover:border-[#BBD8F0] hover:bg-[#FAFDFE]"
              }`}
            >
              {/* Radio Circle Indicator */}
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                  isSelected
                    ? "border-[#1880E6] bg-[#1880E6]"
                    : "border-[#CBD5E1] bg-white"
                }`}
              >
                {isSelected && (
                  <div className="w-2 h-2 rounded-full bg-white shadow-xs" />
                )}
              </div>

              {/* Text Information */}
              <div className="min-w-0 flex-1">
                <span className="block text-[14px] font-[800] text-[#172337] leading-tight">
                  {option.title}
                </span>
                <span className="block text-[12px] text-[#64748B] mt-0.5 leading-snug">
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
