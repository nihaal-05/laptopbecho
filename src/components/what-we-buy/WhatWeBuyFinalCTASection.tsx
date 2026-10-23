"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  LaptopIcon,
  FileTextIcon,
  UsersIcon,
  MessageSquareIcon,
} from "@/components/Icons";

export function WhatWeBuyFinalCTASection() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* MAIN BALANCED LAYOUT: Left (~48%) and Right (~52%)                        */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 sm:gap-12 lg:gap-10 xl:gap-14 mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Eyebrow + Heading + Description + CTAs + Supporting Info     */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[48%] flex flex-col justify-start text-left shrink-0">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                WHAT WE BUY / SECTION 07
              </span>
            </div>

            {/* Main Section Heading: Ready to sell your device? */}
            <h2
              id="final-cta-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.4vw, 4.75rem)",
              }}
            >
              <span className="block text-[#172337]">
                Ready to
              </span>
              <span className="block text-[#2D92E2]">
                sell your device?
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[530px] mb-6 sm:mb-8 font-normal">
              Have a used laptop, desktop, RAM, SSD or HDD? Share your device details and request an offer from Laptop Becho. We handle enquiries across Hyderabad.
            </p>

            {/* Action Buttons: Primary (Get My Quote) & Secondary (Contact Our Team) */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-7 sm:mb-9 lg:mb-10">
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/help"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] border border-[#A0CBEB] hover:border-[#2D92E2] text-[#172337] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 cursor-pointer"
              >
                <span>Contact Our Team</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Supporting Information Beneath CTAs: Two Compact Verified Highlights */}
            <div className="flex items-center gap-4 sm:gap-6 pt-1 text-left">
              {/* Highlight 01: Hyderabad-Wide Enquiries */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#172337]" aria-hidden="true" />
                </div>
                <span className="text-[11px] sm:text-[11.5px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  HYDERABAD-WIDE ENQUIRIES
                </span>
              </div>

              {/* Thin Vertical Separator */}
              <div className="h-5 w-[1px] bg-[#E3EDF7]" aria-hidden="true" />

              {/* Highlight 02: Device-Specific Evaluation */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#172337]" aria-hidden="true" />
                </div>
                <span className="text-[11px] sm:text-[11.5px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  DEVICE-SPECIFIC EVALUATION
                </span>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: Studio Hardware Group Arrangement (~52%)                    */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[52%] flex items-center justify-center relative group pt-4 lg:pt-0">
            {/* Subtle Pale-Blue Background Ambient Depth */}
            <div
              className="absolute w-[460px] h-[360px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-[550px] lg:max-w-none flex items-center justify-center">
              <Image
                src="/images/section07-hero-devices.png"
                alt="Laptops, desktop monitor, PC tower, RAM, SSD and HDD Laptop Becho considers buying across Hyderabad"
                width={536}
                height={470}
                priority
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 550px"
                className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM INFORMATION STRIP: Four Service Pillars                            */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#E3EDF7] rounded-2xl p-5 sm:p-6 md:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 xl:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF7]/80">
            {/* 01 — Devices We Consider */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-3 sm:pt-0 sm:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <LaptopIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  DEVICES WE CONSIDER
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Laptops, desktops, RAM, SSD and HDD.
                </p>
              </div>
            </div>

            {/* 02 — Condition-Based Evaluation */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <FileTextIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  CONDITION-BASED EVALUATION
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Specifications, condition and demand influence offers.
                </p>
              </div>
            </div>

            {/* 03 — Individual & Bulk Enquiries */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <UsersIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  INDIVIDUAL &amp; BULK ENQUIRIES
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  For personal devices and business equipment.
                </p>
              </div>
            </div>

            {/* 04 — Clear Next Steps */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <MessageSquareIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  CLEAR NEXT STEPS
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Our team discusses the process after reviewing your enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ELIGIBILITY DISCLAIMER: Clean Muted Centered Typography                   */}
        {/* ========================================================================= */}
        <p className="text-center text-[12px] sm:text-[12.5px] text-[#55657B] mt-5 font-normal">
          Purchase eligibility and offers depend on device specifications, condition and current market demand.
        </p>
      </div>
    </section>
  );
}
