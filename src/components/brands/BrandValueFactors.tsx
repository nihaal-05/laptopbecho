"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CpuChip, ShieldCheck, Scale, Sparkles } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandValueFactors({ brand }: { brand: BrandConfig }) {
  // Helpful icon mapper for each factor
  const getFactorIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Scale className="w-5 h-5 text-[#2D92E2]" />;
      case 1:
        return <CpuChip className="w-5 h-5 text-[#2D92E2]" />;
      case 2:
        return <Sparkles className="w-5 h-5 text-[#2D92E2]" />;
      case 3:
      default:
        return <ShieldCheck className="w-5 h-5 text-[#2D92E2]" />;
    }
  };

  return (
    <section
      id="resale-factors"
      aria-labelledby="factors-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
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
              VALUATION CRITERIA
            </span>
          </div>

          <h2
            id="factors-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            {brand.valuationFactorsHeading}
          </h2>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            {brand.valuationFactorsDesc}
          </p>
        </div>

        {/* 2x2 Factor Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 lg:gap-8 mb-10 sm:mb-12">
          {brand.valuationFactors.map((factor, idx) => (
            <div
              key={idx}
              className="relative p-7 sm:p-8 md:p-9 bg-[#F6F9FC]/70 hover:bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/40 rounded-2xl transition-all duration-200 group text-left shadow-2xs hover:shadow-xs"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E3EDF7] flex items-center justify-center shadow-2xs group-hover:border-[#2D92E2]/30 transition-colors">
                    {getFactorIcon(idx)}
                  </div>
                  <span className="text-xs font-bold text-[#55657B] tracking-wider uppercase">
                    Factor {factor.number}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#A0CBEB] group-hover:text-[#2D92E2] transition-colors">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#172337] tracking-tight mb-3 group-hover:text-[#2D92E2] transition-colors">
                {factor.title}
              </h3>

              <p className="text-[#55657B] text-[14.5px] sm:text-[15px] leading-relaxed mb-4">
                {factor.description}
              </p>

              <div className="pt-3.5 border-t border-[#E3EDF7]/70 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2D92E2] shrink-0" />
                <span className="text-xs font-semibold text-[#172337]">
                  {factor.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Valuation Note Banner */}
        <div className="w-full p-5 sm:p-6 rounded-2xl bg-[#EBF3FB]/60 border border-[#E3EDF7] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div className="flex items-start gap-3.5">
            <div className="w-2 h-2 rounded-full bg-[#2D92E2] shrink-0 mt-2" />
            <div>
              <h4 className="text-[14px] sm:text-[15px] font-bold text-[#172337]">
                Fair &amp; Transparent Hardware Assessment
              </h4>
              <p className="text-xs sm:text-[13px] text-[#55657B] mt-0.5 leading-relaxed">
                We assess genuine component specifications and current market secondary demand across Hyderabad rather than utilizing arbitrary automated estimators.
              </p>
            </div>
          </div>
          <Link
            href={`/sell?device=laptop&brand=${brand.brandKey}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white text-xs sm:text-[13px] font-bold transition-all shadow-2xs hover:shadow-xs shrink-0 self-start sm:self-auto"
          >
            Request Quotation
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
