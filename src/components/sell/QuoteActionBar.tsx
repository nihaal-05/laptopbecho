"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "@/components/Icons";

interface QuoteActionBarProps {
  selectedDeviceLabel?: string;
  onContinue: () => void;
  disabled?: boolean;
}

export function QuoteActionBar({
  selectedDeviceLabel,
  onContinue,
  disabled = false,
}: QuoteActionBarProps) {
  const buttonText = selectedDeviceLabel
    ? `Continue with ${selectedDeviceLabel}`
    : "Select a Device to Continue";

  return (
    <div className="w-full pt-8 sm:pt-10">
      {/* Action Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-[#E6EFF7]">
        {/* Selected Device Summary */}
        <div className="flex flex-col">
          <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#64748B] uppercase font-sans">
            SELECTED DEVICE
          </span>
          <span className="text-2xl sm:text-[28px] md:text-[32px] font-[900] text-[#172337] tracking-tight mt-0.5">
            {selectedDeviceLabel || "None Selected"}
          </span>
        </div>

        {/* Dynamic Continue Button */}
        <div>
          <button
            type="button"
            disabled={disabled || !selectedDeviceLabel}
            onClick={onContinue}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-bold text-[15px] sm:text-[16px] tracking-tight transition-all duration-200 select-none shadow-md ${
              disabled || !selectedDeviceLabel
                ? "bg-[#CBD5E1] text-[#94A3B8] cursor-not-allowed shadow-none"
                : "bg-[#172337] hover:bg-[#233550] text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-98 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172337]/40"
            }`}
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Help Link Footer */}
      <div className="flex items-center gap-2 pt-4 text-xs sm:text-[13.5px] text-[#55657B]">
        <div className="w-4 h-4 rounded-full bg-[#1880E6] text-white flex items-center justify-center text-[10px] font-black shrink-0">
          ?
        </div>
        <p>
          Not sure what to choose?{" "}
          <Link
            href="/help"
            className="text-[#1880E6] font-semibold hover:underline transition-colors"
          >
            Contact our team
          </Link>{" "}
          for help.
        </p>
      </div>
    </div>
  );
}
