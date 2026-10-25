"use client";

import React from "react";
import { HYDERABAD_LOCALITIES } from "@/data/helpData";

export function HelpServiceAreasSection() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="w-full bg-white relative py-14 sm:py-18 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[760px]">
          <h2
            id="service-areas-heading"
            className="text-[32px] sm:text-[36px] md:text-[38px] lg:text-[40px] font-bold text-[#172337] tracking-tight leading-[1.15] mb-3"
          >
            Areas we serve in Hyderabad
          </h2>

          <p className="text-[#55657B] text-[15.5px] sm:text-[16.5px] leading-relaxed font-normal">
            Select your locality when requesting a quote. We handle enquiries from across Hyderabad.
          </p>
        </div>

        {/* Four-Column Editorial Directory */}
        <div className="border-t border-[#E3EDF7]/80 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 min-[640px]:grid-cols-3 lg:grid-cols-4 gap-x-8 lg:gap-x-12">
            {HYDERABAD_LOCALITIES.map((area) => (
              <div
                key={area}
                className="py-3 sm:py-3.5 border-b border-[#E3EDF7]/70 flex items-center text-left"
              >
                <span className="text-[15px] sm:text-[15.5px] font-medium text-[#172337] tracking-tight leading-normal">
                  {area}
                </span>
              </div>
            ))}
            {/* Desktop 4-column spacer cells to keep continuous horizontal baseline on the 6th row */}
            <div aria-hidden="true" className="hidden lg:block py-3 sm:py-3.5 border-b border-[#E3EDF7]/70" />
            <div aria-hidden="true" className="hidden lg:block py-3 sm:py-3.5 border-b border-[#E3EDF7]/70" />
            <div aria-hidden="true" className="hidden lg:block py-3 sm:py-3.5 border-b border-[#E3EDF7]/70" />
            {/* Mobile 2-column spacer cell to complete 11th row on 2-col screens */}
            <div aria-hidden="true" className="hidden min-[360px]:block min-[640px]:hidden py-3 sm:py-3.5 border-b border-[#E3EDF7]/70" />
          </div>
        </div>

        {/* Plain Informational Text Under Directory */}
        <div className="pt-6 sm:pt-8 text-left">
          <p className="text-[15px] sm:text-[16px] text-[#55657B] font-normal leading-relaxed">
            And other localities across Hyderabad.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HelpServiceAreasSection;
