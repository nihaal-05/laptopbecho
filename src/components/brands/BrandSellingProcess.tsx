"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Laptop, CheckCircle, ShieldCheck } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandSellingProcess({ brand }: { brand: BrandConfig }) {
  const steps = [
    {
      num: "01",
      stage: "STAGE 01",
      title: "Share Device Details",
      desc: `Specify your ${brand.displayName} model family, processor generation, RAM and storage configuration.`,
      highlight: "Online Form",
      time: "2 mins",
    },
    {
      num: "02",
      stage: "STAGE 02",
      title: "Describe Its Condition",
      desc: "Describe functional status, display and battery health, cosmetic signs of use, or optional photos.",
      highlight: "Honest Grading",
      time: "1 min",
    },
    {
      num: "03",
      stage: "STAGE 03",
      title: "Enquiry Review",
      desc: `Our Hyderabad team evaluates the ${brand.displayName} hardware specifications and current local demand.`,
      highlight: "Human Review",
      time: "Same day",
    },
    {
      num: "04",
      stage: "STAGE 04",
      title: "Discuss the Offer",
      desc: "Where viable, we present an offer and schedule a direct, convenient handover in Hyderabad.",
      highlight: "Zero Obligation",
      time: "At your pace",
    },
  ];

  return (
    <section
      id="selling-process"
      aria-labelledby="process-heading"
      className="w-full bg-[#F8FAFD] relative py-14 sm:py-20 lg:py-24 border-b border-[#E3EDF7] scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 lg:mb-16">
          <div className="flex flex-col items-start text-left max-w-[750px]">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs font-bold text-[#2D92E2] tracking-wider uppercase">
                05
              </span>
              <span className="text-[#A0CBEB]" aria-hidden="true">/</span>
              <span className="text-xs font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                HOW TO SELL
              </span>
            </div>

            <h2
              id="process-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
            >
              How to Sell Your {brand.displayName} Laptop
            </h2>

            <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
              A transparent, 4-stage enquiry workflow across Hyderabad designed for speed, fairness, and zero pressure.
            </p>
          </div>

          <Link
            href="/the-becho-way"
            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-[#2D92E2] hover:text-[#172337] transition-colors shrink-0 group self-start md:self-auto"
          >
            Learn about The Becho Way
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Desktop Connected Horizontal Timeline & Mobile Vertical Sequence */}
        <div className="relative mb-12 sm:mb-14">
          {/* Desktop connecting guide line passing through all steps */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-[#E3EDF7] z-0"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/50 shadow-2xs hover:shadow-xs transition-all duration-200 text-left group"
              >
                <div>
                  {/* Milestone Node */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-full bg-white border-2 border-[#172337] group-hover:border-[#2D92E2] text-[#172337] group-hover:text-[#2D92E2] font-mono font-bold text-sm flex items-center justify-center transition-colors shadow-2xs">
                      {step.num}
                    </span>
                    <span className="text-[11px] font-semibold text-[#55657B] bg-[#F8FAFD] px-2.5 py-1 rounded-full border border-[#E3EDF7]">
                      {step.highlight}
                    </span>
                  </div>

                  {/* Stage Label */}
                  <span className="font-mono text-[11px] font-bold text-[#2D92E2] tracking-wider uppercase block mb-1.5">
                    {step.stage}
                  </span>

                  <h3 className="text-base sm:text-lg font-bold text-[#172337] tracking-tight mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13.5px] text-[#55657B] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-[#E3EDF7] flex items-center justify-between text-xs text-[#55657B]">
                  <span className="inline-flex items-center gap-1.5 text-[#2D92E2] font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Verified step
                  </span>
                  <span className="font-mono text-[11px] text-[#A0CBEB]">
                    {step.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Preselected Brand Action Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 p-6 rounded-2xl bg-white border border-[#E3EDF7] shadow-2xs text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shrink-0 border border-[#A0CBEB]/40">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-[#172337]">
                Ready to submit your {brand.displayName} details?
              </p>
              <p className="text-xs text-[#55657B] mt-0.5">
                Brand <span className="font-semibold text-[#172337]">&ldquo;{brand.displayName}&rdquo;</span> is automatically preselected in our secure valuation form.
              </p>
            </div>
          </div>

          <Link
            href={`/sell?device=laptop&brand=${brand.brandKey}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white text-xs sm:text-[13px] font-bold transition-all shadow-2xs hover:shadow-xs shrink-0"
          >
            Start {brand.displayName} Quotation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
