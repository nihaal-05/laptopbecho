"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  FileTextIcon,
  RupeeIcon,
  MessageSquareIcon,
} from "@/components/Icons";

function BlueCheckCircle({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2D92E2"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export interface EvaluationFactorItem {
  id: string;
  stepNum: string;
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  supportingDetails: string[];
}

export const EVALUATION_FACTORS: EvaluationFactorItem[] = [
  {
    id: "factor-01",
    stepNum: "01",
    title: "Brand & Model",
    description:
      "Different manufacturers, models and product generations can have different resale values.",
    image: "/images/tbw-sec02-card1-brands.png",
    imageWidth: 260,
    imageHeight: 110,
    supportingDetails: [
      "Manufacturer and model",
      "Product series and generation",
    ],
  },
  {
    id: "factor-02",
    stepNum: "02",
    title: "Specifications",
    description:
      "Hardware specifications help us understand a device's capabilities and potential resale value.",
    image: "/images/tbw-sec02-card2-specs.png",
    imageWidth: 260,
    imageHeight: 110,
    supportingDetails: [
      "Processor and performance",
      "RAM and storage capacity",
    ],
  },
  {
    id: "factor-03",
    stepNum: "03",
    title: "Condition",
    description:
      "Both functional and physical condition influence the evaluation.",
    image: "/images/tbw-sec02-card3-condition.png",
    imageWidth: 260,
    imageHeight: 110,
    supportingDetails: [
      "Working or non-working status",
      "Cosmetic condition and reported faults",
    ],
  },
  {
    id: "factor-04",
    stepNum: "04",
    title: "Market Demand",
    description:
      "Current resale demand and availability can influence the offer.",
    image: "/images/tbw-sec02-card4-demand.png",
    imageWidth: 260,
    imageHeight: 110,
    supportingDetails: [
      "Current resale demand",
      "Availability and model desirability",
    ],
  },
];

export function DeviceEvaluationSection() {
  return (
    <section
      id="device-evaluation"
      aria-labelledby="device-evaluation-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* MAIN TWO-COLUMN BALANCED LAYOUT: Left (~48%) and Right (~52%)             */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-10 xl:gap-14 mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Editorial copy + CTA + Device Photography (~48%)             */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[48%] flex flex-col justify-start text-left shrink-0">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                THE BECHO WAY / SECTION 02
              </span>
            </div>

            {/* Main Section Heading: How we evaluate your device. */}
            <h2
              id="device-evaluation-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 4.75rem)",
              }}
            >
              <span className="block text-[#172337]">
                How we evaluate
              </span>
              <span className="block text-[#2D92E2]">
                your device.
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[530px] mb-6 sm:mb-8 font-normal">
              Every device is different. We consider its model, specifications, condition and current resale demand when reviewing its potential value.
            </p>

            {/* Primary CTA Button */}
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
            <div className="relative w-full max-w-[500px] group">
              {/* Soft Ice Blue ambient background depth */}
              <div
                className="absolute w-[440px] h-[320px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-4 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/tbw-sec02-hero-devices.png"
                  alt="Laptops, desktop monitor, PC tower, RAM, SSD and HDD Laptop Becho considers in Hyderabad"
                  width={465}
                  height={205}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 465px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: 2x2 Grid of Four Evaluation Panels (~52%)                   */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[52%] flex flex-col justify-start flex-1">
            {/* Top Directory Bar */}
            <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                  KEY FACTORS WE CONSIDER
                </span>
              </div>

              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] font-bold tracking-tight select-none font-sans">
                04 MAIN FACTORS
              </span>
            </div>

            {/* 2x2 Panels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {EVALUATION_FACTORS.map((factor) => (
                <div
                  key={factor.id}
                  className="flex flex-col justify-between p-5 sm:p-6 bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/40 transition-all duration-200 rounded-2xl shadow-2xs min-h-[340px] sm:min-h-[355px] text-left group"
                >
                  {/* Top Bar: Number Badge */}
                  <div className="flex items-center justify-start w-full mb-2.5">
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] sm:text-[11.5px] font-bold tracking-tight select-none font-sans">
                      {factor.stepNum}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col mb-2">
                    <h3 className="text-[18px] sm:text-[19px] md:text-[20px] font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors duration-200">
                      {factor.title}
                    </h3>
                    <p className="text-[#55657B] text-[13px] sm:text-[13.5px] leading-snug mt-1 font-normal">
                      {factor.description}
                    </p>
                  </div>

                  {/* Hardware Visual */}
                  <div className="w-full h-[100px] sm:h-[112px] relative flex items-center justify-center my-2 select-none overflow-hidden">
                    <Image
                      src={factor.image}
                      alt={`${factor.title} hardware evaluation factor Laptop Becho reviews`}
                      width={factor.imageWidth}
                      height={factor.imageHeight}
                      unoptimized
                      className="max-h-full max-w-full w-auto h-auto object-contain select-none transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Supporting Details with Blue Check Icons */}
                  <div className="flex flex-col gap-1.5 pt-3 mt-auto text-left border-t border-[#E3EDF7]/70">
                    {factor.supportingDetails.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <BlueCheckCircle
                          className="w-4 h-4 text-[#2D92E2] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-[12px] sm:text-[12.5px] text-[#475569] font-medium tracking-tight truncate">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM INFORMATION STRIP: Four Service Highlights                         */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#E3EDF7] rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF7]/80">
            {/* 01 — Individual Review */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-3 sm:pt-0 sm:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <FileTextIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  INDIVIDUAL REVIEW
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Each enquiry is evaluated using its device details.
                </p>
              </div>
            </div>

            {/* 02 — Multiple Factors */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  MULTIPLE FACTORS
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Model, specifications, condition and demand all matter.
                </p>
              </div>
            </div>

            {/* 03 — Condition-Based Offers */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <RupeeIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  CONDITION-BASED OFFERS
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Potential offers reflect individual device characteristics.
                </p>
              </div>
            </div>

            {/* 04 — Clear Explanation */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <MessageSquareIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  CLEAR EXPLANATION
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Our team can discuss the factors influencing an offer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
