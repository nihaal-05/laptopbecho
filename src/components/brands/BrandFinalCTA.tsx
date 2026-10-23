"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, ShieldCheck, MapPin, Sparkles } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandFinalCTA({ brand }: { brand: BrandConfig }) {
  return (
    <section
      id="brand-cta"
      aria-labelledby="brand-final-cta-heading"
      className="w-full bg-white relative py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Main CTA Card with restrained Midnight Sky styling */}
        <div className="relative rounded-3xl bg-[#F6F9FC] border border-[#E3EDF7] p-8 sm:p-12 md:p-16 lg:p-20 text-center overflow-hidden shadow-xs">
          {/* Subtle decorative geometric background element */}
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-[#A0CBEB]/20 via-[#E3EDF7]/10 to-transparent blur-3xl pointer-events-none rounded-full"
          />

          <div className="relative z-10 max-w-[820px] mx-auto flex flex-col items-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E3EDF7] mb-5 sm:mb-6 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#2D92E2]" />
              <span className="text-xs font-bold text-[#172337] tracking-wider uppercase">
                HYDERABAD LAPTOP QUOTATION
              </span>
            </div>

            {/* Headline */}
            <h2
              id="brand-final-cta-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#172337] tracking-tight leading-[1.15] mb-5"
            >
              {brand.closingCta.line1} <br className="hidden sm:inline" />
              <span className="text-[#2D92E2]">{brand.closingCta.line2}</span>
            </h2>

            {/* Description */}
            <p className="text-[#55657B] text-base sm:text-lg md:text-[19px] leading-relaxed mb-8 sm:mb-10 max-w-[680px]">
              {brand.closingCta.description}
            </p>

            {/* Dual CTAs: Primary Quote + Help / Phone */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10">
              <Link
                href={`/sell?device=laptop&brand=${brand.brandKey}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white font-bold text-sm sm:text-[15px] transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{brand.ctaQuoteLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/help"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] border border-[#E3EDF7] hover:border-[#A0CBEB] font-bold text-sm sm:text-[15px] transition-all shadow-2xs hover:shadow-xs"
              >
                <span>Need Help?</span>
                <ArrowUpRight className="w-4 h-4 text-[#55657B]" />
              </Link>
            </div>

            {/* Trust and Location Indicators */}
            <div className="pt-8 border-t border-[#E3EDF7] w-full flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-[13px] text-[#55657B] font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2D92E2]" />
                <span>Serving all areas across Hyderabad</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2D92E2]" />
                <span>Zero obligation &amp; honest review</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#2D92E2]" />
                <a
                  href="tel:+919763436459"
                  className="hover:text-[#172337] transition-colors font-semibold"
                >
                  097634 36459
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
