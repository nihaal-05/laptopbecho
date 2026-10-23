"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  FileTextIcon,
  RupeeIcon,
} from "@/components/Icons";

function BlueCheckCircle({
  className = "w-3.5 h-3.5",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#058EFE"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function MessageCircleIcon({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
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

export interface ConditionCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  supportingDetails: string;
  href: string;
}

export const CONDITION_CATEGORIES: ConditionCategoryItem[] = [
  {
    id: "01",
    title: "Working Devices",
    description: "Fully functional devices in good working condition.",
    image: "/images/section05-thumb-working.png",
    supportingDetails: "Powers on · All features working · Good condition",
    href: "/sell?condition=working",
  },
  {
    id: "02",
    title: "Used Devices",
    description: "Pre-owned devices with normal signs of use.",
    image: "/images/section05-thumb-used.png",
    supportingDetails: "Minor scratches · Regular usage · Fully functional",
    href: "/sell?condition=used",
  },
  {
    id: "03",
    title: "Older Devices",
    description: "Older models that still work and have value.",
    image: "/images/section05-thumb-older.png",
    supportingDetails: "Previous generation · Functional · Evaluated individually",
    href: "/sell?condition=older",
  },
  {
    id: "04",
    title: "Damaged Devices",
    description: "Devices with issues or not working can also be enquired.",
    image: "/images/section05-thumb-damaged.png",
    supportingDetails: "Screen issues · Hardware problems · Reviewed case-by-case",
    href: "/sell?condition=damaged",
  },
];

export function DeviceConditionsSection() {
  return (
    <section
      id="device-conditions"
      aria-labelledby="device-conditions-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* MAIN TWO-COLUMN LAYOUT: Left (~45%) and Right (~55%) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 items-start mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Editorial copy + Multi-device condition photography */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-start text-left">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                WHAT WE BUY / SECTION 05
              </span>
            </div>

            {/* Main Section Heading: Device conditions we consider. */}
            <h2
              id="device-conditions-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.04] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.4vw, 4.85rem)",
              }}
            >
              <span className="block text-[#172337] sm:whitespace-nowrap">
                Device conditions
              </span>
              <span className="block text-[#058EFE] sm:whitespace-nowrap">
                we consider.
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] max-w-[520px] mb-6 sm:mb-7 font-normal">
              We review devices in different conditions — working, used, older or even damaged. Share the actual condition so we can evaluate and give a fair quote across Hyderabad.
            </p>

            {/* Primary CTA: Get My Quote */}
            <div className="flex items-center mb-8 sm:mb-10 lg:mb-12">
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
            </div>

            {/* Left-Side Realistic Device Setup Photography */}
            <div className="relative w-full max-w-[495px] group">
              {/* Soft Ice Blue ambient background depth */}
              <div
                className="absolute w-[380px] h-[300px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-6 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/section05-devices-group.png"
                  alt="Working laptop, damaged cracked screen laptop and desktop PC tower Laptop Becho considers in Hyderabad"
                  width={425}
                  height={237}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 425px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: 2x2 Grid of Four Condition Tiles */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {CONDITION_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="group flex flex-col justify-between p-5 sm:p-6 bg-white border border-[#E3EDF7] hover:border-[#058EFE]/40 hover:bg-[#F8FAFD]/70 active:bg-[#F1F6FB] transition-all duration-200 rounded-2xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#058EFE]/20 shadow-2xs hover:shadow-xs min-h-[260px] sm:min-h-[275px]"
                  aria-label={`${category.title} - ${category.description}`}
                >
                  {/* Top Bar: Number Pill + Circular Arrow */}
                  <div className="flex items-center justify-between w-full mb-3">
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#058EFE] text-[11px] sm:text-[11.5px] font-bold tracking-tight select-none font-sans">
                      {category.id}
                    </span>

                    <div className="w-8 h-8 rounded-full border border-[#058EFE]/40 group-hover:border-[#058EFE] group-hover:bg-[#058EFE] flex items-center justify-center text-[#058EFE] group-hover:text-white transition-all duration-200 shadow-2xs">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col text-left mb-2">
                    <h3 className="text-[18px] sm:text-[19px] md:text-[20px] font-bold text-[#172337] tracking-tight group-hover:text-[#058EFE] transition-colors duration-200">
                      {category.title}
                    </h3>
                    <p className="text-[#55657B] text-[13px] sm:text-[13.5px] leading-snug mt-1 font-normal">
                      {category.description}
                    </p>
                  </div>

                  {/* Product Photography */}
                  <div className="w-full h-[95px] sm:h-[105px] relative flex items-center justify-center my-2 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={`${category.title} representation Laptop Becho evaluates`}
                      width={185}
                      height={100}
                      unoptimized
                      className="max-h-full w-auto object-contain select-none transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Bottom Supporting Details with Blue Check Icon */}
                  <div className="flex items-center gap-1.5 pt-2 mt-auto text-left border-t border-[#E3EDF7]/60">
                    <BlueCheckCircle className="w-3.5 h-3.5 text-[#058EFE] shrink-0" aria-hidden="true" />
                    <span className="text-[11px] sm:text-[11.5px] text-[#55657B] font-medium tracking-tight truncate">
                      {category.supportingDetails}
                    </span>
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
            {/* Item 01: All Conditions Considered */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-3 sm:pt-0 sm:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  ALL CONDITIONS CONSIDERED
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Working, used, older and damaged devices.
                </p>
              </div>
            </div>

            {/* Item 02: Device-Specific Review */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <FileTextIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  DEVICE-SPECIFIC REVIEW
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Each device is evaluated individually by our team.
                </p>
              </div>
            </div>

            {/* Item 03: Fair Evaluation */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <RupeeIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  FAIR EVALUATION
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Offers depend on actual condition and specifications.
                </p>
              </div>
            </div>

            {/* Item 04: Guidance & Next Steps */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E3EDF7] flex items-center justify-center shrink-0 shadow-xs">
                <MessageCircleIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]" aria-hidden="true" />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  GUIDANCE &amp; NEXT STEPS
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Our team explains the next steps after review.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Disclaimer Note */}
        <p className="text-center text-[12px] sm:text-[12.5px] text-[#55657B] mt-5 font-normal">
          Purchase eligibility and valuation depend on specifications, physical condition and current demand.
        </p>
      </div>
    </section>
  );
}
