"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck, MapPin, CheckCircle } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandHero({ brand }: { brand: BrandConfig }) {
  const handleScrollToModels = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("model-families");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="brand-hero"
      aria-labelledby="brand-hero-heading"
      className="w-full bg-white relative pt-4 sm:pt-6 pb-12 sm:pb-16 md:pb-20 lg:pb-24 border-b border-[#E3EDF7]/80"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Breadcrumb Navigation for SEO & User Orientation */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <ol className="flex items-center gap-2 text-xs sm:text-[13px] text-[#55657B]">
            <li>
              <Link href="/" className="hover:text-[#172337] transition-colors">
                Home
              </Link>
            </li>
            <li className="text-[#A0CBEB]">/</li>
            <li>
              <Link href="/what-we-buy" className="hover:text-[#172337] transition-colors">
                What We Buy
              </Link>
            </li>
            <li className="text-[#A0CBEB]">/</li>
            <li className="font-semibold text-[#172337] truncate" aria-current="page">
              {brand.displayName} Laptops
            </li>
          </ol>
        </nav>

        {/* Two-Column Balanced Hero Composition */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 sm:gap-12 lg:gap-10 xl:gap-14">
          {/* ========================================================= */}
          {/* LEFT COLUMN: Editorial Copy & CTAs (~52%)                  */}
          {/* ========================================================= */}
          <div className="w-full lg:w-[52%] flex flex-col justify-start text-left shrink-0">
            {/* Eyebrow with Brand Logo Indicator */}
            <div className="flex items-center gap-2 mb-3 sm:mb-4 lg:mb-5">
              <span className="font-mono text-xs font-bold text-[#2D92E2] tracking-wider uppercase">
                01
              </span>
              <span className="text-[#A0CBEB]" aria-hidden="true">/</span>
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                {brand.eyebrow}
              </span>
            </div>

            {/* Main H1 Headline */}
            <h1
              id="brand-hero-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 4.75rem)",
              }}
            >
              <span className="block text-[#172337]">{brand.h1.normal}</span>
              <span className="block text-[#2D92E2]">{brand.h1.highlight}</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[560px] mb-6 sm:mb-8 font-normal">
              {brand.heroDesc}
            </p>

            {/* Action Buttons: Primary Quote + Secondary Explore Models */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8 sm:mb-10">
              {/* Primary Quote CTA */}
              <Link
                href={`/sell?device=laptop&brand=${brand.brandKey}`}
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>{brand.ctaQuoteLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>

              {/* Secondary Explore Models Action */}
              <button
                type="button"
                onClick={handleScrollToModels}
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] border border-[#E3EDF7] hover:border-[#2D92E2]/50 text-[14px] sm:text-[14.5px] font-semibold tracking-tight shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 cursor-pointer"
              >
                <span>{brand.exploreModelsLabel}</span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>
            </div>

            {/* Service Information Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 border-t border-[#E3EDF7]/70 text-[12px] sm:text-[12.5px] text-[#475569] font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2D92E2] shrink-0" />
                <span>Verified Valuation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#2D92E2] shrink-0" />
                <span>Hyderabad-Wide Service</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#2D92E2] shrink-0" />
                <span>Zero Obligation Quote</span>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: Realistic Device Composition (~48%)          */}
          {/* ========================================================= */}
          <div className="w-full lg:w-[48%] flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[580px] lg:max-w-[640px] flex flex-col items-center justify-center py-4 sm:py-6 group">
              {/* Soft Ice Blue Ambient Glow */}
              <div
                className="absolute w-[440px] sm:w-[520px] h-[320px] sm:h-[380px] bg-gradient-to-tr from-[#E3EDF7]/60 via-[#EBF3FB]/40 to-transparent rounded-full blur-3xl pointer-events-none top-2 left-1/2 -translate-x-1/2"
                aria-hidden="true"
              />

              {/* Brand Logo Floating Badge */}
              <div className="absolute top-0 right-2 sm:right-4 z-20 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-[#E3EDF7] shadow-xs flex items-center gap-2.5">
                <Image
                  src={brand.logo}
                  alt={`${brand.displayName} logo`}
                  width={brand.logoWidth}
                  height={brand.logoHeight}
                  className="h-4 sm:h-5 w-auto object-contain filter"
                />
              </div>

              {/* Realistic Hardware Product Photography */}
              <div className="relative z-10 w-full flex flex-col items-center justify-center pt-8 sm:pt-6">
                <Image
                  src={brand.heroImage}
                  alt={`Sell your used ${brand.displayName} laptop in Hyderabad`}
                  width={640}
                  height={480}
                  priority
                  unoptimized
                  className="w-full max-w-[520px] h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {/* Natural Ground Contact Shadow */}
                <div
                  className="w-[75%] h-3 bg-gradient-to-r from-transparent via-[#172337]/12 to-transparent blur-[5px] rounded-full mt-1.5 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
