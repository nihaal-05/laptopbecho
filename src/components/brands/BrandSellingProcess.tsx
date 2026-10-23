"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Laptop, CheckCircle, ShieldCheck, Sparkles } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandSellingProcess({ brand }: { brand: BrandConfig }) {
  const steps = [
    {
      num: "01",
      title: "Tell Us About Your Laptop",
      desc: `Specify your ${brand.displayName} model family, processor generation, RAM & storage configuration.`,
      highlight: "Quick online form",
    },
    {
      num: "02",
      title: "Share Its Condition",
      desc: "Describe functional status, screen & battery health, cosmetic signs of use, or optional photos.",
      highlight: "Accurate evaluation",
    },
    {
      num: "03",
      title: "We Review Your Enquiry",
      desc: "Our Hyderabad team reviews the hardware specifications and local secondary market demand.",
      highlight: "Personal human review",
    },
    {
      num: "04",
      title: "Discuss Next Steps",
      desc: "Where an offer is viable, we discuss the offer and convenient handover arrangements in Hyderabad.",
      highlight: "Zero obligation",
    },
  ];

  return (
    <section
      id="selling-process"
      aria-labelledby="process-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 lg:mb-16">
          <div className="flex flex-col items-start text-left max-w-[750px]">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                HOW IT WORKS
              </span>
            </div>

            <h2
              id="process-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
            >
              How to Sell Your {brand.displayName} Laptop
            </h2>

            <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
              A transparent, streamlined enquiry process across Hyderabad without pressure or hidden deductions.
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

        {/* Desktop Horizontal Process Strip / Mobile Vertical Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 relative mb-12 sm:mb-14">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#F6F9FC]/60 border border-[#E3EDF7] hover:border-[#2D92E2]/40 transition-all duration-200 group text-left"
            >
              {/* Connector line for desktop (between cards 1, 2, 3) */}
              {idx < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-[2px] bg-[#E3EDF7] z-10"
                />
              )}

              <div>
                {/* Step Number & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-full bg-white border border-[#E3EDF7] text-[#172337] font-bold text-xs flex items-center justify-center font-mono shadow-2xs group-hover:border-[#2D92E2] group-hover:text-[#2D92E2] transition-colors">
                    {step.num}
                  </span>
                  <span className="text-[11px] font-semibold text-[#55657B] bg-white px-2.5 py-0.5 rounded-full border border-[#E3EDF7]">
                    {step.highlight}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#172337] tracking-tight mb-2.5">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-[13.5px] text-[#55657B] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-[#E3EDF7]/60 flex items-center gap-1.5 text-xs text-[#2D92E2] font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Simple &amp; direct</span>
              </div>
            </div>
          ))}
        </div>

        {/* Conversion Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white border border-[#E3EDF7] shadow-2xs text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shrink-0">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm sm:text-[15px] font-bold text-[#172337]">
                Ready to submit your {brand.displayName} details?
              </p>
              <p className="text-xs text-[#55657B]">
                Your device type and brand will be preselected automatically in the quotation form.
              </p>
            </div>
          </div>

          <Link
            href={`/sell?device=laptop&brand=${brand.brandKey}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white text-xs sm:text-[13px] font-bold transition-all shadow-2xs hover:shadow-xs shrink-0"
          >
            Start {brand.displayName} Quotation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
