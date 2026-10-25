"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MANUFACTURER_DIRECTORY } from "@/data/brandsData";

export function BrandStrip() {
  return (
    <section
      className="w-full relative z-10 pt-5 pb-8 sm:pb-12"
      aria-label="Supported Laptop and Desktop Brands"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Responsive Brand Strip Container */}
        <div className="w-full flex items-center justify-start lg:justify-between gap-3 sm:gap-4 md:gap-5 lg:gap-5.5 xl:gap-6 overflow-x-auto py-3 no-scrollbar scroll-smooth">
          {MANUFACTURER_DIRECTORY.map((brand) => (
            <Link
              key={brand.id}
              href={brand.route}
              title={`Sell your ${brand.name} laptop in Hyderabad`}
              aria-label={`Sell your ${brand.name} laptop in Hyderabad`}
              className="flex-shrink-0 min-h-[44px] px-1 sm:px-1.5 flex items-center justify-center transition-all duration-200 hover:opacity-80 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#42A0E7] focus-visible:ring-offset-2 rounded-lg group cursor-pointer"
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={brand.width}
                height={brand.height}
                style={{
                  height: `${brand.stripHeight}px`,
                  width: "auto",
                  maxWidth: "none",
                  objectFit: "contain",
                }}
                className={`${brand.stripLogoClass} object-contain pointer-events-none select-none transition-opacity duration-200`}
                unoptimized
                priority
              />
            </Link>
          ))}

          {/* Thin Vertical Divider */}
          <div
            className="h-6 sm:h-7 w-[1.5px] bg-[#CFDCE8] flex-shrink-0 mx-0.5 sm:mx-1"
            aria-hidden="true"
          />

          {/* And More (Static informational text label only - strictly non-clickable) */}
          <div className="flex-shrink-0 flex items-center min-h-[44px] px-1 select-none">
            <span
              className="text-[13px] sm:text-[14px] font-semibold text-[#55657B] tracking-tight whitespace-nowrap cursor-default"
              aria-label="And More brands considered"
            >
              And More
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStrip;
