"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle, AlertTriangle, ShieldCheck, HelpCircle } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandConditionGuide({ brand }: { brand: BrandConfig }) {
  // Condition status badge color and icon helper
  const getConditionMeta = (status: string) => {
    switch (status.toLowerCase()) {
      case "working":
        return {
          badgeBg: "bg-[#EBF3FB]",
          badgeText: "text-[#2D92E2]",
          borderColor: "border-[#A0CBEB]/50",
          icon: <CheckCircle className="w-4 h-4 text-[#2D92E2]" />,
        };
      case "used":
        return {
          badgeBg: "bg-[#E3EDF7]/60",
          badgeText: "text-[#172337]",
          borderColor: "border-[#E3EDF7]",
          icon: <CheckCircle className="w-4 h-4 text-[#55657B]" />,
        };
      case "older":
        return {
          badgeBg: "bg-[#F0F4F8]",
          badgeText: "text-[#55657B]",
          borderColor: "border-[#E3EDF7]",
          icon: <HelpCircle className="w-4 h-4 text-[#55657B]" />,
        };
      case "damaged":
      case "faulty":
      default:
        return {
          badgeBg: "bg-[#FFF4E5]",
          badgeText: "text-[#B76E00]",
          borderColor: "border-[#FFE2B3]",
          icon: <AlertTriangle className="w-4 h-4 text-[#B76E00]" />,
        };
    }
  };

  return (
    <section
      id="device-conditions"
      aria-labelledby="conditions-heading"
      className="w-full bg-[#F6F9FC]/70 relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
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
              DEVICE CONDITIONS
            </span>
          </div>

          <h2
            id="conditions-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            {brand.conditionGuideHeading}
          </h2>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            {brand.conditionGuideDesc}
          </p>
        </div>

        {/* 4 Condition Cards in a balanced 4-column (or 2x2 responsive) strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {brand.conditionGuide.map((item, idx) => {
            const meta = getConditionMeta(item.status);
            return (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 sm:p-7 bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/40 rounded-2xl shadow-2xs hover:shadow-xs transition-all duration-200 text-left group"
              >
                <div>
                  {/* Badge & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${meta.badgeBg} ${meta.badgeText} text-xs font-bold tracking-tight`}
                    >
                      {meta.icon}
                      {item.title}
                    </span>
                    <span className="text-xs font-mono font-medium text-[#A0CBEB]">
                      Tier 0{idx + 1}
                    </span>
                  </div>

                  <p className="text-[#55657B] text-[13.5px] sm:text-[14px] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Practical guidance tip */}
                <div className="pt-3.5 border-t border-[#E3EDF7]/70 bg-[#F6F9FC]/50 -mx-6 -mb-6 sm:-mx-7 sm:-mb-7 p-4 sm:p-5 rounded-b-2xl">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#2D92E2] block mb-1">
                    Assessment Note
                  </span>
                  <p className="text-xs text-[#55657B] leading-relaxed font-medium">
                    {item.guidance}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clear Transparency Callout */}
        <div className="p-6 sm:p-7 bg-white border border-[#E3EDF7] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-5 text-left">
          <div className="max-w-[800px]">
            <h4 className="text-[15px] sm:text-[16px] font-bold text-[#172337] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#2D92E2]" />
              Honest Assessment Without Fixed Commitments
            </h4>
            <p className="text-xs sm:text-[13.5px] text-[#55657B] mt-1.5 leading-relaxed">
              We review genuine conditions individually. Selecting an honest assessment in the quote form helps ensure a prompt, accurate quotation for your {brand.displayName} device without unexpected renegotiations later.
            </p>
          </div>
          <Link
            href={`/sell?device=laptop&brand=${brand.brandKey}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white text-xs sm:text-[13px] font-bold transition-all shadow-2xs hover:shadow-xs shrink-0 self-start md:self-auto"
          >
            Start Quotation
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
