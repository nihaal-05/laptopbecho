"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, ShieldCheck, MapPin } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandFinalCTA({ brand }: { brand: BrandConfig }) {
  return (
    <section
      id="brand-cta"
      aria-labelledby="brand-final-cta-heading"
      className="w-full bg-[#F8FAFD] relative py-16 sm:py-20 lg:py-24 border-b border-[#E3EDF7]"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Architectural Midnight Navy Container */}
        <div className="relative rounded-3xl bg-[#172337] p-8 sm:p-12 md:p-16 lg:p-20 text-center overflow-hidden shadow-md">
          {/* Subtle architectural ambient lines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#A0CBEB_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none"
          />

          <div className="relative z-10 max-w-[820px] mx-auto flex flex-col items-center">
            {/* Monospace Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 mb-6 backdrop-blur-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A0CBEB]" />
              <span className="text-[11px] font-mono font-bold text-[#A0CBEB] tracking-widest uppercase">
                07 / GET YOUR {brand.displayName.toUpperCase()} QUOTE
              </span>
            </div>

            {/* Manufacturer-Specific Headline */}
            <h2
              id="brand-final-cta-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5"
            >
              {brand.closingCta.line1} <br className="hidden sm:inline" />
              <span className="text-[#A0CBEB]">{brand.closingCta.line2}</span>
            </h2>

            {/* Short Supporting Description */}
            <p className="text-[#D2E3F3] text-base sm:text-lg md:text-[18px] leading-relaxed mb-8 sm:mb-10 max-w-[660px]">
              {brand.closingCta.description}
            </p>

            {/* Dual CTAs: Primary Quote + Secondary Help */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10">
              <Link
                href={`/sell?device=laptop&brand=${brand.brandKey}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] font-bold text-sm sm:text-[15px] transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{brand.ctaQuoteLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#172337]" />
              </Link>

              <Link
                href="/help"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/20 hover:border-white/40 font-bold text-sm sm:text-[15px] transition-all"
              >
                <span>Need Assistance?</span>
                <ArrowUpRight className="w-4 h-4 text-[#A0CBEB]" />
              </Link>
            </div>

            {/* Hyderabad Local Verification Indicators */}
            <div className="pt-8 border-t border-white/10 w-full flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-[13px] text-[#A0CBEB]/90 font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A0CBEB]" />
                <span>Door pickup across Hyderabad &amp; Secunderabad</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A0CBEB]" />
                <span>Zero obligation &amp; honest review</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#A0CBEB]" />
                <a
                  href="tel:+919763436459"
                  className="hover:text-white transition-colors font-semibold underline underline-offset-2"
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
