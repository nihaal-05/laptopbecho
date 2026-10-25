"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MANUFACTURER_DIRECTORY } from "@/data/brandsData";

export function BrandStrip() {
  return (
    <section
      className="w-full relative z-10 my-4 sm:my-6 bg-white border-y border-[#E3EDF7] shadow-[0_1px_3px_rgba(23,35,55,0.02)]"
      aria-label="Supported Laptop and Desktop Brands"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Full-width unified horizontal brand strip with native inertia touch-scrolling */}
        <div
          className="w-full flex items-center justify-start lg:justify-between gap-6 sm:gap-7 md:gap-8 lg:gap-0 overflow-x-auto no-scrollbar scroll-smooth py-4 sm:py-5 lg:py-6 touch-pan-x"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {MANUFACTURER_DIRECTORY.map((brand) => (
            <Link
              key={brand.id}
              href={brand.route}
              title={`Sell your ${brand.name} laptop in Hyderabad`}
              aria-label={`Sell your ${brand.name} laptop in Hyderabad`}
              className="flex-shrink-0 flex items-center justify-center min-h-[44px] px-1 sm:px-1.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#42A0E7] focus-visible:ring-offset-2 rounded-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 group cursor-pointer"
            >
              <div className="h-10 flex items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={brand.width}
                  height={brand.height}
                  className={`${brand.stripLogoClass} object-contain pointer-events-none select-none transition-opacity duration-200`}
                  unoptimized
                  priority
                />
              </div>
            </Link>
          ))}

          {/* Subtle Vertical Separator */}
          <div
            className="h-6 sm:h-7 w-px bg-[#E3EDF7] flex-shrink-0 mx-2 lg:mx-3"
            aria-hidden="true"
          />

          {/* And More (Static informational text label only - strictly non-clickable) */}
          <div
            className="flex-shrink-0 flex items-center justify-center min-h-[44px] px-1 select-none cursor-default"
            aria-hidden="true"
          >
            <span className="text-[13px] sm:text-[14px] font-semibold text-[#55657B] tracking-tight whitespace-nowrap">
              And More
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStrip;

