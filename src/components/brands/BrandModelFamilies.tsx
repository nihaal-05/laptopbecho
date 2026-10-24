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
      className="w-full bg-white relative py-14 sm:py-18 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[850px]">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs font-bold text-[#2D92E2] tracking-wider uppercase">
              02
            </span>
            <span className="text-[#A0CBEB]" aria-hidden="true">/</span>
            <span className="text-xs font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
              MODEL DIRECTORY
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

        {/* Structured Editorial Directory Grid with Hairline Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-8 sm:gap-y-10 mb-12 sm:mb-14">
          {brand.modelFamilies.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between pb-8 sm:pb-9 border-b border-[#E3EDF7]/80 group text-left"
            >
              <div>
                {/* Header: Series name, index & category tag */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-[#8DA3BE]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors">
                      {item.series}
                    </h3>
                  </div>

                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] font-semibold tracking-tight shrink-0">
                    {item.badge}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[#55657B] text-[13.5px] sm:text-[14.5px] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Footer: Ideal For & Direct Quote CTA */}
              <div className="pt-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#55657B]">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8DA3BE]">
                    Target:
                  </span>
                  <span className="font-medium text-[#172337] truncate max-w-[280px]">
                    {item.idealFor}
                  </span>
                </div>

                <Link
                  href={`/sell?device=laptop&brand=${brand.brandKey}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D92E2] hover:text-[#172337] transition-colors shrink-0 group/link"
                >
                  <span>Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Supporting Note & Manual Entry CTA */}
        <div className="w-full rounded-2xl bg-[#F6F9FC] border border-[#E3EDF7] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex flex-col text-left">
            <span className="text-[13.5px] sm:text-[14.5px] font-bold text-[#172337]">
              Don&apos;t see your exact {brand.displayName} model listed above?
            </span>
            <span className="text-[12.5px] sm:text-[13px] text-[#55657B] mt-0.5">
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
