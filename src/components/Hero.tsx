"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "./Icons";

interface HeroProps {
  onOpenQuote?: () => void;
  onOpenHowItWorks?: () => void;
}

export function Hero({ onOpenQuote, onOpenHowItWorks }: HeroProps) {
  return (
    <section className="w-full relative overflow-hidden pt-4 sm:pt-6 md:pt-8 pb-4">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[460px] md:min-h-[500px]">
          {/* Left Column: Brand Copy & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center z-10 py-2 sm:py-4">
            {/* Eyebrow badge */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-7 sm:w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block" />
              <span className="text-[11px] sm:text-[12px] md:text-[13px] font-bold tracking-[0.14em] text-[#172337]/90 uppercase font-sans">
                SELL Your Used Laptop in Hyderabad
              </span>
            </div>

            {/* Main Display Headline */}
            <h1 className="text-[44px] sm:text-[56px] md:text-[64px] lg:text-[70px] xl:text-[76px] font-[900] tracking-[-0.04em] leading-[1.04] mb-5 sm:mb-6">
              <span className="block text-[#172337]">
                Purana laptop?
              </span>
              <span className="block text-[#42A0E7]">
                Becho smart.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <div className="max-w-[460px] mb-7 sm:mb-8 text-[#55657B] text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-[1.58] font-normal">
              <p>
                Your old laptop, desktop or parts still have value. Tell us about your device and get an offer based on its condition.
              </p>
              <p className="mt-1 font-medium text-[#415167]">
                Simple, clear and straightforward.
              </p>
            </div>

            {/* CTA Action Row */}
            <div className="flex items-center flex-wrap gap-4 sm:gap-6">
              {/* Primary Pill Button */}
              <button
                type="button"
                onClick={onOpenQuote}
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:bg-[#233550] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>

              {/* Secondary Action: How It Works */}
              <button
                type="button"
                onClick={onOpenHowItWorks}
                className="group inline-flex items-center gap-2.5 sm:gap-3 text-[#172337] hover:text-[#42A0E7] transition-colors duration-200 cursor-pointer py-1.5 focus:outline-none"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#E5F1FA] border border-[#D5E6F5] flex items-center justify-center text-[#172337] group-hover:bg-[#D7E9F6] group-hover:scale-105 transition-all duration-200 shadow-xs">
                  <Play className="w-3.5 h-3.5 fill-[#172337] text-[#172337] ml-0.5" />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold tracking-tight">
                  How it works
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Realistic Device Composition */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            {/* Visual Container */}
            <div className="relative w-full max-w-[700px] lg:max-w-none rounded-2xl lg:rounded-none overflow-hidden group">
              <div className="relative aspect-[16/10] sm:aspect-[16/9.5] lg:aspect-[16/9.5] w-full">
                <Image
                  src="/images/hero-devices-flawless.png"
                  alt="Laptop Becho - Sell Used Laptops, Desktops, RAM, SSD, and HDD in Hyderabad"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 750px"
                  className="object-cover object-center transform transition-transform duration-700 group-hover:scale-[1.01]"
                  unoptimized
                />
              </div>

              {/* Subtle ambient lighting blend gradient at the left edge for desktop */}
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F8FAFD] via-[#F8FAFD]/60 to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
