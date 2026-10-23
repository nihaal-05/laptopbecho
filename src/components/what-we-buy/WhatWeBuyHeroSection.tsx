"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "@/components/Icons";

export function WhatWeBuyHeroSection() {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("categories");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({
        top: window.innerHeight * 0.85,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      aria-labelledby="what-we-buy-heading"
      className="w-full bg-white relative overflow-hidden pt-2 sm:pt-4 md:pt-6 lg:pt-8 pb-8 sm:pb-12 lg:pb-16"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center min-h-[auto] lg:min-h-[540px]">
          {/* LEFT COLUMN: ~48-50% on desktop */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center z-10 py-1 sm:py-2 text-left">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5 animate-fade-in">
              <span
                className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                WHAT WE BUY
              </span>
            </div>

            {/* Main Hero Headline: Responsive two-line composition */}
            <h1
              id="what-we-buy-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.04] mb-4 sm:mb-5 lg:mb-6 animate-fade-in-delay-1"
              style={{
                fontSize: "clamp(2.15rem, 4.4vw, 4.85rem)",
              }}
            >
              <span className="block text-[#172337] sm:whitespace-nowrap">
                The tech you own.
              </span>
              <span className="block text-[#058EFE] sm:whitespace-nowrap">
                The tech we buy.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] lg:text-[17.5px] leading-[1.58] max-w-[560px] mb-7 sm:mb-8 lg:mb-9 font-normal animate-fade-in-delay-2">
              From everyday laptops and complete desktop systems to RAM, SSDs and HDDs — we buy a wide range of devices and components across Hyderabad.
            </p>

            {/* CTA Buttons Row: Stack on mobile (<640px), row on sm+ */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 md:gap-5 mb-7 sm:mb-9 lg:mb-10 animate-fade-in-delay-3">
              {/* Primary CTA: Explore What We Buy */}
              <a
                href="#categories"
                onClick={handleExploreClick}
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-white text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Explore What We Buy</span>
                <svg
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:translate-y-0.5 transition-transform duration-200 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </a>

              {/* Secondary CTA: Get My Quote */}
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] border border-[#A0CBEB] hover:border-[#058EFE] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A0CBEB]/40 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Bottom Service Indicators: responsive wrap */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5 pt-1 animate-fade-in-delay-5">
              {/* Indicator 01: Location */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-[#172337]" aria-hidden="true" />
                </div>
                <span className="text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.08em] sm:tracking-[0.1em] text-[#172337] uppercase font-sans">
                  HYDERABAD-WIDE ENQUIRIES
                </span>
              </div>

              {/* Vertical Divider */}
              <div
                className="hidden sm:block w-[1px] h-5 sm:h-6 bg-[#CBD5E1]"
                aria-hidden="true"
              />

              {/* Indicator 02: Review */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#172337]" aria-hidden="true" />
                </div>
                <span className="text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.08em] sm:tracking-[0.1em] text-[#172337] uppercase font-sans">
                  DEVICE-SPECIFIC REVIEW
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ~50-52% on desktop */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0 animate-fade-in-delay-4">
            {/* Soft pale-blue ambient background curves matching reference */}
            <div
              className="absolute w-[460px] sm:w-[540px] lg:w-[620px] h-[360px] sm:h-[420px] lg:h-[480px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none -top-10 -right-6"
              aria-hidden="true"
            />

            {/* Pristine photorealistic device composition */}
            <div className="relative z-10 w-full max-w-[620px] sm:max-w-[700px] lg:max-w-[760px] xl:max-w-[820px] group">
              <Image
                src="/images/what-we-buy-hero-devices.png"
                alt="Laptops, desktops, RAM, SSD and HDD hardware Laptop Becho buys in Hyderabad"
                width={820}
                height={665}
                priority
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, (max-width: 1440px) 50vw, 820px"
                className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
