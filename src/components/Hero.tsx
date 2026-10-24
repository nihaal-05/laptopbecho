"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "./Icons";

interface HeroProps {
  onOpenQuote?: () => void;
  onOpenHowItWorks?: () => void;
}

export function Hero({ onOpenQuote, onOpenHowItWorks }: HeroProps) {
  return (
    <section className="w-full relative overflow-hidden pt-4 sm:pt-6 md:pt-8 lg:pt-6 pb-6 sm:pb-8 lg:pb-8 min-h-[500px] lg:min-h-[560px] xl:min-h-[600px] flex flex-col justify-center bg-gradient-to-b from-[#E7F2FA] via-[#F0F6FC] to-[#F8FAFD]">
      {/* ============================================================== */}
      {/* LAYER 01: Full-Height Dedicated Desktop Hardware Layer (~55-60%)*/}
      {/* ============================================================== */}
      <div
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-[58vw] max-w-[940px] pointer-events-none select-none overflow-hidden z-0"
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 10%, black 34%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 10%, black 34%, black 95%, transparent 100%)",
        }}
      >
        <div
          className="absolute right-2 xl:right-6 top-0 bottom-0 w-[136%] h-full"
        >
          <Image
            src="/images/hero-bg-seamless.png"
            alt="Laptop Becho - Sell Used Laptops, Desktops, RAM, SSD, and HDD in Hyderabad"
            fill
            priority
            quality={100}
            sizes="(max-width: 1440px) 60vw, 940px"
            className="object-contain object-right"
            unoptimized
          />
        </div>
      </div>

      {/* ============================================================== */}
      {/* LAYER 02: HTML Hero Editorial Content & Interactive CTAs       */}
      {/* ============================================================== */}
      <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          {/* Left Hero Content: ~42-45% Editorial Balance */}
          <div className="w-full lg:max-w-[480px] xl:max-w-[520px] flex flex-col justify-center py-2 sm:py-4">
            {/* Eyebrow badge */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-7 sm:w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block" />
              <span className="text-[11px] sm:text-[12px] md:text-[13px] font-bold tracking-[0.14em] text-[#172337]/90 uppercase font-sans">
                SELL YOUR USED LAPTOP IN HYDERABAD
              </span>
            </div>

            {/* Main Display Headline */}
            <h1 className="text-[36px] sm:text-[44px] md:text-[50px] lg:text-[54px] xl:text-[64px] 2xl:text-[70px] font-[900] tracking-[-0.04em] leading-[1.04] mb-4 sm:mb-6">
              <span className="block text-[#172337]">
                Purana laptop?
              </span>
              <span className="block text-[#42A0E7]">
                Becho smart.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <div className="max-w-[460px] mb-6 sm:mb-8 text-[#55657B] text-[14px] sm:text-[15px] md:text-[15.5px] lg:text-[16px] leading-[1.58] font-normal">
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
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:bg-[#233550] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>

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

          {/* Mobile & Tablet Product Area (< 1024px) */}
          <div className="lg:hidden relative w-full mt-6 sm:mt-8 max-w-[640px] mx-auto overflow-hidden pointer-events-none select-none">
            <div
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 6%, black 18%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 6%, black 16%, black 86%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 6%, black 18%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 6%, black 16%, black 86%, transparent 100%)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            >
              <div
                className="relative w-[150%] h-[150%] flex items-center justify-center"
                style={{
                  transform: "translate(-15%, 0%)",
                }}
              >
                <Image
                  src="/images/hero-bg-seamless.png"
                  alt="Laptop Becho - Sell Used Laptops, Desktops, RAM, SSD, and HDD in Hyderabad"
                  fill
                  priority
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-contain object-center"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
