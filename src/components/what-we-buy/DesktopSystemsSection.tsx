"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, MapPin, ShieldCheck } from "@/components/Icons";

function ClockIcon({ className = "w-4 h-4", ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MessageCircleIcon({ className = "w-4 h-4", ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

export interface DesktopCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  href: string;
}

export const DESKTOP_CATEGORIES: DesktopCategoryItem[] = [
  {
    id: "01",
    title: "Desktop PCs",
    description: "Complete desktop systems for work, home and daily use.",
    image: "/images/section03-thumb-desktop-pcs.png",
    slug: "desktop-pcs",
    href: "/sell?device=desktop&category=desktop-pcs",
  },
  {
    id: "02",
    title: "Gaming Desktops",
    description: "High-performance systems for gaming and creative work.",
    image: "/images/section03-thumb-gaming-desktops.png",
    slug: "gaming-desktops",
    href: "/sell?device=desktop&category=gaming-desktops",
  },
  {
    id: "03",
    title: "All-in-One PCs",
    description: "Space-saving systems with built-in display, processor and essentials.",
    image: "/images/section03-thumb-aio-pcs.png",
    slug: "aio-pcs",
    href: "/sell?device=desktop&category=aio-pcs",
  },
  {
    id: "04",
    title: "Workstations",
    description: "Professional-grade systems for advanced and specialized use.",
    image: "/images/section03-thumb-workstations.png",
    slug: "workstations",
    href: "/sell?device=desktop&category=workstations",
  },
];

export function DesktopSystemsSection() {
  return (
    <section
      id="desktop-systems"
      aria-labelledby="desktop-systems-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* MAIN TWO-COLUMN LAYOUT: Left (~48%) and Right (~52%) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 items-start mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Editorial copy + desktop setup photography */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-start text-left">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                WHAT WE BUY / SECTION 03
              </span>
            </div>

            {/* Main Section Heading: Desktop systems we buy. */}
            <h2
              id="desktop-systems-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.04] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.4vw, 4.85rem)",
              }}
            >
              <span className="block text-[#172337] sm:whitespace-nowrap">
                Desktop systems
              </span>
              <span className="block text-[#058EFE] sm:whitespace-nowrap">
                we buy.
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] max-w-[540px] mb-6 sm:mb-7 font-normal">
              From complete desktop PCs and all-in-ones to gaming rigs and workstations. We consider a wide range of desktop systems across Hyderabad.
            </p>

            {/* Primary CTA: Sell Your Desktop */}
            <div className="flex items-center mb-5 sm:mb-6">
              <Link
                href="/sell?device=desktop"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Sell Your Desktop</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Supporting Microcopy */}
            <div className="flex items-center gap-2.5 mb-8 sm:mb-10 lg:mb-12">
              <span
                className="w-5 h-[1.5px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.12em] text-[#55657B] uppercase font-sans">
                EVERY DEVICE REVIEWED INDIVIDUALLY
              </span>
            </div>

            {/* Left-Side Realistic Desktop Setup Photography */}
            <div className="relative w-full max-w-[495px] group">
              {/* Soft Ice Blue ambient background depth */}
              <div
                className="absolute w-[380px] h-[300px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-6 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/section03-desktop-setup.png"
                  alt="Desktop setup with monitor, PC tower, keyboard and mouse Laptop Becho buys in Hyderabad"
                  width={475}
                  height={250}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 475px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: The Desktop Directory (4 category cards) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-start">
            {/* Directory Header */}
            <div className="flex items-center justify-between pb-4 sm:pb-5 mb-4 sm:mb-5 border-b border-[#E3EDF7]">
              {/* Left Title */}
              <div className="flex items-center gap-2.5">
                <span
                  className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-[12px] sm:text-[13px] md:text-[13.5px] font-bold tracking-[0.12em] text-[#172337] uppercase font-sans">
                  THE DESKTOP DIRECTORY
                </h3>
              </div>

              {/* Right Count Badge */}
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#E3EDF7] text-[#058EFE] text-[11px] sm:text-[11.5px] font-bold tracking-wide uppercase font-sans">
                04 CATEGORIES
              </span>
            </div>

            {/* Stack of 4 Horizontal Category Cards */}
            <div className="w-full flex flex-col gap-3.5 sm:gap-4">
              {DESKTOP_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="group flex items-center justify-between p-4 sm:p-5 bg-white border border-[#E3EDF7] hover:border-[#058EFE]/40 hover:bg-[#F8FAFD]/70 active:bg-[#F1F6FB] transition-all duration-200 rounded-2xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#058EFE]/20 shadow-2xs hover:shadow-xs"
                  aria-label={`${category.title} - ${category.description}`}
                >
                  {/* Left: Number + Thumbnail + Divider + Title/Description */}
                  <div className="flex items-center gap-3.5 sm:gap-5 md:gap-6 flex-1 min-w-0 pr-2 sm:pr-4">
                    {/* Two-digit number */}
                    <span className="text-[15px] sm:text-[16px] md:text-[17px] font-bold text-[#058EFE] w-6 sm:w-7 shrink-0 select-none font-sans">
                      {category.id}
                    </span>

                    {/* Thumbnail Image */}
                    <div className="w-[68px] sm:w-[82px] md:w-[94px] h-[68px] sm:h-[80px] md:h-[88px] shrink-0 relative flex items-center justify-center bg-white rounded-lg overflow-hidden">
                      <Image
                        src={category.image}
                        alt={`${category.title} Laptop Becho considers buying`}
                        width={95}
                        height={100}
                        unoptimized
                        className="w-full h-full object-contain select-none transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Thin vertical separator */}
                    <div
                      className="hidden sm:block w-[1px] h-11 bg-[#E3EDF7] shrink-0"
                      aria-hidden="true"
                    />

                    {/* Category Title & Supporting Description */}
                    <div className="flex flex-col min-w-0 text-left">
                      <h4 className="text-[17px] sm:text-[19px] md:text-[20px] font-bold text-[#172337] tracking-tight group-hover:text-[#058EFE] transition-colors duration-200 truncate sm:whitespace-normal">
                        {category.title}
                      </h4>
                      <p className="text-[#55657B] text-[13px] sm:text-[14px] md:text-[14.5px] leading-relaxed mt-0.5 line-clamp-2 sm:line-clamp-none font-normal">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: Circular Arrow Action */}
                  <div className="shrink-0 flex items-center justify-center pl-2">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#058EFE]/40 group-hover:border-[#058EFE] group-hover:bg-[#058EFE] flex items-center justify-center text-[#058EFE] group-hover:text-white transition-all duration-200 shadow-2xs">
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM INFORMATION STRIP: Four Service Highlights in a Minimal Container */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#E3EDF7] rounded-2xl p-5 sm:p-6 md:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 xl:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF7]/80">
            {/* Item 01: Hyderabad-Wide Enquiries */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-3 sm:pt-0 sm:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  HYDERABAD-WIDE ENQUIRIES
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  We accept enquiries from all areas in Hyderabad.
                </p>
              </div>
            </div>

            {/* Item 02: Device-Specific Review */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  DEVICE-SPECIFIC REVIEW
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Each system is evaluated individually.
                </p>
              </div>
            </div>

            {/* Item 03: Fair Evaluation */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <ClockIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  FAIR EVALUATION
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Based on actual condition and specifications.
                </p>
              </div>
            </div>

            {/* Item 04: Quick Response */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <MessageCircleIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  QUICK RESPONSE
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Get an update after our evaluation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
