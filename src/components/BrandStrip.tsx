"use client";

import React from "react";
import Image from "next/image";
import {
  AppleLogo,
  DellLogo,
  HpLogo,
  LenovoLogo,
  AsusLogo,
  AcerLogo,
  MsiLogo,
  SamsungLogo,
  MicrosoftLogo,
  LgLogo,
} from "./BrandLogos";

export function BrandStrip() {
  return (
    <section
      className="w-full relative z-10 pt-5 pb-8 sm:pb-12"
      aria-label="Supported Laptop and Desktop Brands"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Responsive Brand Strip Container */}
        <div className="w-full flex items-center justify-between gap-4 sm:gap-6 md:gap-8 overflow-x-auto py-2 no-scrollbar opacity-95">
          {/* Brand item: Apple */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <AppleLogo className="h-[21px] w-auto" />
          </div>

          {/* Brand item: Dell */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <DellLogo className="h-[26px] w-auto" />
          </div>

          {/* Brand item: HP */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <HpLogo className="h-[26px] w-auto" />
          </div>

          {/* Brand item: Lenovo */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <LenovoLogo />
          </div>

          {/* Brand item: ASUS */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <AsusLogo />
          </div>

          {/* Brand item: acer */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <AcerLogo />
          </div>

          {/* Brand item: msi */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <MsiLogo />
          </div>

          {/* Brand item: Samsung */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <SamsungLogo />
          </div>

          {/* Brand item: Microsoft */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <MicrosoftLogo />
          </div>

          {/* Brand item: LG */}
          <div className="flex-shrink-0 flex items-center justify-center text-[#172337] hover:text-[#42A0E7] transition-colors duration-200">
            <LgLogo />
          </div>

          {/* Vertical Divider */}
          <div className="h-6 w-[1.5px] bg-[#CFDCE8] flex-shrink-0 mx-1 hidden sm:block" />

          {/* And More */}
          <div className="flex-shrink-0">
            <span className="text-[13px] sm:text-[14px] font-semibold text-[#172337]/90 tracking-tight whitespace-nowrap">
              And More
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
