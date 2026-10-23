"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandModelFamilies({ brand }: { brand: BrandConfig }) {
  return (
    <section
      id="model-families"
      aria-labelledby="model-families-heading"
      className="w-full bg-[#F6F9FC]/60 relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[850px]">
          <div className="flex items-center gap-2.5 mb-3">
            <span
              className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
              MODELS &amp; PRODUCT FAMILIES
            </span>
          </div>

          <h2
            id="model-families-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            {brand.modelFamiliesHeading}
          </h2>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            {brand.modelFamiliesDesc}
          </p>
        </div>

        {/* Grid of Model Families */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {brand.modelFamilies.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-6 sm:p-7 bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/50 rounded-2xl shadow-2xs hover:shadow-xs transition-all duration-200 group text-left"
            >
              <div>
                {/* Badge & Step indicator */}
                <div className="flex items-center justify-between mb-3.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] font-bold tracking-tight">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[#8DA3BE]">
                    FAMILY 0{idx + 1}
                  </span>
                </div>

                {/* Series Title */}
                <h3 className="text-xl sm:text-[22px] font-bold text-[#172337] tracking-tight mb-2 group-hover:text-[#2D92E2] transition-colors duration-200">
                  {item.series}
                </h3>

                {/* Description */}
                <p className="text-[#55657B] text-[13.5px] sm:text-[14px] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Footer: Ideal For + Subtle Link */}
              <div className="pt-4 border-t border-[#E3EDF7]/75 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8DA3BE] font-sans">
                    Commonly Used For
                  </span>
                  <span className="text-[12px] font-medium text-[#172337] truncate max-w-[200px]">
                    {item.idealFor}
                  </span>
                </div>

                <Link
                  href={`/sell?device=laptop&brand=${brand.brandKey}`}
                  className="w-8 h-8 rounded-full bg-[#F6F9FC] border border-[#E3EDF7] group-hover:border-[#2D92E2] group-hover:bg-[#2D92E2] group-hover:text-white flex items-center justify-center text-[#172337] transition-all duration-200 shrink-0"
                  aria-label={`Sell ${item.series}`}
                  title={`Request quotation for ${item.series}`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Supporting Note & Manual Entry CTA */}
        <div className="w-full rounded-2xl bg-white border border-[#E3EDF7] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex flex-col text-left">
            <span className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#172337]">
              Don&apos;t see your exact {brand.displayName} model listed above?
            </span>
            <span className="text-[12.5px] sm:text-[13px] text-[#55657B]">
              You can still enter custom series, sub-models, and exact configurations directly into our quotation form.
            </span>
          </div>

          <Link
            href={`/sell?device=laptop&brand=${brand.brandKey}`}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[13.5px] font-semibold shrink-0 transition-all duration-200"
          >
            <span>Sell Your {brand.displayName} Laptop</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}
