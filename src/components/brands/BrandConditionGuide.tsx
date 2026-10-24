"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle, AlertTriangle, ShieldCheck, HelpCircle } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandConditionGuide({ brand }: { brand: BrandConfig }) {
  // Condition status tier metadata helper
  const getConditionMeta = (status: string, idx: number) => {
    switch (status.toLowerCase()) {
      case "working":
        return {
          accentColor: "border-t-[#2D92E2]",
          pillBg: "bg-[#EBF3FB]",
          pillText: "text-[#2D92E2]",
          dotColor: "bg-[#2D92E2]",
          tierBadge: "bg-[#EBF3FB] text-[#2D92E2]",
          icon: <CheckCircle className="w-4 h-4 text-[#2D92E2]" />,
        };
      case "used":
        return {
          accentColor: "border-t-[#172337]",
          pillBg: "bg-[#F0F4F8]",
          pillText: "text-[#172337]",
          dotColor: "bg-[#172337]",
          tierBadge: "bg-[#F0F4F8] text-[#172337]",
          icon: <CheckCircle className="w-4 h-4 text-[#55657B]" />,
        };
      case "older":
        return {
          accentColor: "border-t-[#A0CBEB]",
          pillBg: "bg-[#E3EDF7]/60",
          pillText: "text-[#55657B]",
          dotColor: "bg-[#55657B]",
          tierBadge: "bg-[#E3EDF7]/60 text-[#55657B]",
          icon: <HelpCircle className="w-4 h-4 text-[#55657B]" />,
        };
      case "damaged":
      case "faulty":
      default:
        return {
          accentColor: "border-t-[#E3A008]",
          pillBg: "bg-[#FFF8EB]",
          pillText: "text-[#B76E00]",
          dotColor: "bg-[#E3A008]",
          tierBadge: "bg-[#FFF8EB] text-[#B76E00]",
          icon: <AlertTriangle className="w-4 h-4 text-[#B76E00]" />,
        };
    }
  };

  return (
    <section
      id="device-conditions"
      aria-labelledby="conditions-heading"
      className="w-full bg-white relative py-14 sm:py-20 lg:py-24 border-b border-[#E3EDF7] scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[850px]">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs font-bold text-[#2D92E2] tracking-wider uppercase">
              04
            </span>
            <span className="text-[#A0CBEB]" aria-hidden="true">/</span>
            <span className="text-xs font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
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

        {/* 4 Architectural Condition Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {brand.conditionGuide.map((item, idx) => {
            const meta = getConditionMeta(item.status, idx);
            return (
              <div
                key={idx}
                className={`flex flex-col justify-between bg-white border border-[#E3EDF7] ${meta.accentColor} border-t-2 rounded-2xl shadow-2xs hover:shadow-xs hover:border-[#A0CBEB] transition-all duration-200 text-left overflow-hidden group`}
              >
                <div className="p-6 sm:p-7">
                  {/* Tier Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] font-bold text-[#55657B] uppercase tracking-wider">
                      GRADE 0{idx + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-tight ${meta.pillBg} ${meta.pillText}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${meta.dotColor}`} />
                      {item.title}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#172337] mb-2.5">
                    {item.status} Condition
                  </h3>

                  <p className="text-[#55657B] text-xs sm:text-[13.5px] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Practical Assessment Note Box */}
                <div className="bg-[#F8FAFD] border-t border-[#E3EDF7] p-5 text-left">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    {meta.icon}
                    <span className="text-[11px] font-bold tracking-wider uppercase text-[#172337]">
                      Evaluation Note
                    </span>
                  </div>
                  <p className="text-xs text-[#55657B] leading-relaxed">
                    {item.guidance}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparent Assessment Banner */}
        <div className="p-6 sm:p-7 rounded-2xl bg-[#F8FAFD] border border-[#E3EDF7] flex flex-col md:flex-row md:items-center justify-between gap-5 text-left">
          <div className="max-w-[820px]">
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
            Start {brand.displayName} Quotation
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
