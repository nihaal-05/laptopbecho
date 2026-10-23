"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, MapPin, ShieldCheck } from "@/components/Icons";

function CogIcon({ className = "w-4 h-4", ...props }: React.SVGProps<SVGSVGElement>) {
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
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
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

export interface ComponentCategoryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  capacities: string[];
  techDetails: {
    label: string;
    value: string;
  }[];
  ctaText: string;
  href: string;
}

export const COMPONENT_CATEGORIES: ComponentCategoryItem[] = [
  {
    id: "01",
    title: "RAM (Memory)",
    subtitle: "MEMORY MODULES",
    description: "DDR3, DDR4, DDR5 — desktop and laptop memory modules.",
    image: "/images/section04-thumb-ram.png",
    capacities: ["4GB", "8GB", "16GB", "32GB+"],
    techDetails: [
      { label: "Generation", value: "DDR3 / DDR4 / DDR5" },
      { label: "Format", value: "Desktop DIMM / Laptop SO-DIMM" },
      { label: "Quantity", value: "Single or multiple modules" },
    ],
    ctaText: "Sell Your RAM",
    href: "/sell?device=ram",
  },
  {
    id: "02",
    title: "SSDs (Solid State Drives)",
    subtitle: "SOLID-STATE STORAGE",
    description: "SATA and NVMe SSDs in various capacities.",
    image: "/images/section04-thumb-ssd.png",
    capacities: ["120GB", "250GB", "500GB", "1TB+"],
    techDetails: [
      { label: "Interface", value: "SATA / NVMe" },
      { label: "Form Factor", value: "2.5-inch / M.2" },
      { label: "Capacity", value: "Multiple capacities reviewed" },
    ],
    ctaText: "Sell Your SSD",
    href: "/sell?device=ssd",
  },
  {
    id: "03",
    title: "HDDs (Hard Disk Drives)",
    subtitle: "HARD DISK STORAGE",
    description: "SATA HDDs for desktop and laptop systems.",
    image: "/images/section04-thumb-hdd.png",
    capacities: ["500GB", "1TB", "2TB", "4TB+"],
    techDetails: [
      { label: "Device Type", value: "Internal / External" },
      { label: "Size", value: "2.5-inch / 3.5-inch" },
      { label: "Capacity", value: "Multiple capacities reviewed" },
    ],
    ctaText: "Sell Your HDD",
    href: "/sell?device=hdd",
  },
];

export function ComputerComponentsSection() {
  return (
    <section
      id="computer-components"
      aria-labelledby="computer-components-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* MAIN TWO-COLUMN LAYOUT: Left (~48%) and Right (~52%) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 items-start mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Editorial copy + Components group photography */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-start text-left">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                WHAT WE BUY / SECTION 04
              </span>
            </div>

            {/* Main Section Heading: Computer components we buy. */}
            <h2
              id="computer-components-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.04] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.4vw, 4.85rem)",
              }}
            >
              <span className="block text-[#172337] sm:whitespace-nowrap">
                Computer
              </span>
              <span className="block text-[#172337] sm:whitespace-nowrap">
                components
              </span>
              <span className="block text-[#058EFE] sm:whitespace-nowrap">
                we buy.
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] max-w-[540px] mb-6 sm:mb-7 font-normal">
              From RAM and SSDs to HDDs and other essential parts. We consider a wide range of computer components across Hyderabad. Spare memory and storage still deserve a closer look.
            </p>

            {/* Primary CTA: Sell Your Components */}
            <div className="flex items-center mb-5 sm:mb-6">
              <Link
                href="/sell?device=ram"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Sell Your Components</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Supporting Microcopy */}
            <div className="flex items-center gap-2.5 mb-6 sm:mb-8 lg:mb-10">
              <span
                className="w-5 h-[1.5px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.12em] text-[#55657B] uppercase font-sans">
                EVERY COMPONENT REVIEWED INDIVIDUALLY
              </span>
            </div>

            {/* Left-Side Realistic Hardware Group Photography */}
            <div className="relative w-full max-w-[495px] group">
              {/* Soft Ice Blue ambient background depth */}
              <div
                className="absolute w-[380px] h-[300px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-6 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/section04-components-group.png"
                  alt="RAM modules, Samsung NVMe SSD, SanDisk SATA SSD and Seagate HDD Laptop Becho buys in Hyderabad"
                  width={475}
                  height={247}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 475px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: The Component Directory (3 category cards) */}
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
                  THE COMPONENT DIRECTORY
                </h3>
              </div>

              {/* Right Count Badge */}
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#E3EDF7] text-[#058EFE] text-[11px] sm:text-[11.5px] font-bold tracking-wide uppercase font-sans">
                03 CATEGORIES
              </span>
            </div>

            {/* Stack of 3 Component Cards */}
            <div className="w-full flex flex-col gap-3.5 sm:gap-4">
              {COMPONENT_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 bg-white border border-[#E3EDF7] hover:border-[#058EFE]/40 hover:bg-[#F8FAFD]/70 active:bg-[#F1F6FB] transition-all duration-200 rounded-2xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#058EFE]/20 shadow-2xs hover:shadow-xs gap-3 sm:gap-0"
                  aria-label={`${category.title} - ${category.description}`}
                >
                  {/* Left: Number + Thumbnail + Divider + Content */}
                  <div className="flex items-center gap-3 sm:gap-4 md:gap-5 flex-1 min-w-0 pr-1 sm:pr-4">
                    {/* Two-digit number */}
                    <span className="text-[15px] sm:text-[16px] md:text-[17px] font-bold text-[#058EFE] w-6 sm:w-7 shrink-0 select-none font-sans">
                      {category.id}
                    </span>

                    {/* Thumbnail Image */}
                    <div className="w-[72px] sm:w-[86px] md:w-[96px] h-[70px] sm:h-[82px] md:h-[90px] shrink-0 relative flex items-center justify-center bg-white rounded-lg overflow-hidden">
                      <Image
                        src={category.image}
                        alt={`${category.title} Laptop Becho considers buying`}
                        width={96}
                        height={90}
                        unoptimized
                        className="w-full h-full object-contain select-none transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Thin vertical separator */}
                    <div
                      className="hidden sm:block w-[1px] h-14 bg-[#E3EDF7] shrink-0"
                      aria-hidden="true"
                    />

                    {/* Category Title, Description & Capacity Badges */}
                    <div className="flex flex-col min-w-0 text-left">
                      <h4 className="text-[17px] sm:text-[18.5px] md:text-[19.5px] font-bold text-[#172337] tracking-tight group-hover:text-[#058EFE] transition-colors duration-200">
                        {category.title}
                      </h4>
                      <p className="text-[#55657B] text-[13px] sm:text-[13.5px] md:text-[14px] leading-snug mt-0.5 font-normal">
                        {category.description}
                      </p>

                      {/* Capacity Pills */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                        {category.capacities.map((cap) => (
                          <span
                            key={cap}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#172337] text-[11px] font-semibold tracking-tight select-none border border-[#E3EDF7]/60 group-hover:border-[#058EFE]/20"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Circular Arrow Action */}
                  <div className="shrink-0 flex items-center justify-end sm:justify-center pl-2 pt-1 sm:pt-0">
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
        {/* BOTTOM INFORMATION STRIP: Four Service Highlights */}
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

            {/* Item 02: Component-Specific Review */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  COMPONENT-SPECIFIC REVIEW
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Each component is evaluated individually.
                </p>
              </div>
            </div>

            {/* Item 03: Multiple Capacities */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <CogIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  MULTIPLE CAPACITIES
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  We consider various brands, models and capacities.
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

        {/* ========================================================================= */}
        {/* BOTTOM CONVERSION STRIP: Midnight Navy Conversion Bar */}
        {/* ========================================================================= */}
        <div className="mt-6 sm:mt-8 w-full bg-[#172337] rounded-2xl p-6 sm:p-8 md:p-9 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col text-left max-w-[620px]">
            <h4 className="text-xl sm:text-2xl md:text-[25px] font-bold text-white tracking-tight leading-tight">
              Ready to sell a component?
            </h4>
            <p className="text-[#A0CBEB] text-sm sm:text-[15px] mt-1.5 font-normal leading-relaxed">
              Choose RAM, SSD or HDD to begin a device-specific enquiry.
            </p>
          </div>

          <div className="shrink-0 flex items-center">
            <Link
              href="/sell"
              className="group inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#A0CBEB] hover:bg-white text-[#172337] font-bold text-[14.5px] sm:text-[15px] transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Get My Quote</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Disclaimer Note */}
        <p className="text-center text-[12px] sm:text-[12.5px] text-[#55657B] mt-4 font-normal">
          Purchase eligibility and offers depend on specifications, condition and current demand.
        </p>
      </div>
    </section>
  );
}
