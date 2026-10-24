"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  MapPin,
  ShieldCheck,
  LaptopIcon,
  UsersIcon,
} from "@/components/Icons";

/* ============================================================== */
/* Minimal Process Stage Icons                                    */
/* ============================================================== */

function DocumentIcon({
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
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function SearchIcon({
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
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function PriceTagIcon({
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
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

function PaymentCardIcon({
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
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

/* ============================================================== */
/* Process Stages Structured Data                                 */
/* ============================================================== */

export interface ProcessStageItem {
  id: string;
  stepNum: string;
  shortTitle: string;
  fullTitle: string;
  shortDesc: string;
  fullDesc: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
  actionHref: string;
}

export const PROCESS_STAGES: ProcessStageItem[] = [
  {
    id: "step-01",
    stepNum: "01",
    shortTitle: "01 — Enquire",
    fullTitle: "01 — Enquire",
    shortDesc: "Share your device details.",
    fullDesc:
      "Tell us about your device's brand, model, specifications and condition in a few simple steps.",
    icon: DocumentIcon,
    actionHref: "/sell",
  },
  {
    id: "step-02",
    stepNum: "02",
    shortTitle: "02 — Evaluation",
    fullTitle: "02 — Evaluation",
    shortDesc: "Our team reviews your device.",
    fullDesc:
      "Our team reviews the information and evaluates your device based on hardware specs and condition.",
    icon: SearchIcon,
    actionHref: "/help",
  },
  {
    id: "step-03",
    stepNum: "03",
    shortTitle: "03 — Offer",
    fullTitle: "03 — Offer",
    shortDesc: "Discuss a possible offer based on its condition.",
    fullDesc:
      "Receive and review an offer based on the device's specifications, condition and current market demand.",
    icon: PriceTagIcon,
    actionHref: "/help",
  },
  {
    id: "step-04",
    stepNum: "04",
    shortTitle: "04 — Payment",
    fullTitle: "04 — Payment",
    shortDesc: "Payment follows the agreed sale.",
    fullDesc:
      "Once the terms are agreed, we'll discuss handover and payment arrangements across Hyderabad.",
    icon: PaymentCardIcon,
    actionHref: "/help",
  },
];

export function TheBechoWayHero() {
  const handleScrollToProcess = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("process-strip");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="the-becho-way-hero"
      aria-labelledby="the-becho-way-heading"
      className="w-full bg-white relative pt-4 pb-12 sm:pb-16 md:pb-20 lg:pb-24"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* TOP TWO-COLUMN HERO COMPOSITION: Left (~45%) and Right (~55%)             */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 sm:gap-12 lg:gap-8 xl:gap-12 mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Editorial Hero Content (~45%)                                */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[45%] flex flex-col justify-start text-left shrink-0">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                THE BECHO WAY / SECTION 01
              </span>
            </div>

            {/* Main H1 Heading: A simple way to sell your tech. */}
            <h1
              id="the-becho-way-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 4.75rem)",
              }}
            >
              <span className="block text-[#172337]">
                A simple way
              </span>
              <span className="block text-[#2D92E2]">
                to sell your tech.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[530px] mb-6 sm:mb-8 font-normal">
              From enquiry to payment, we keep the process simple and clear. Here&apos;s how Laptop Becho helps you sell your used laptop, desktop or computer components across Hyderabad.
            </p>

            {/* Hero CTA Buttons */}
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

              <button
                type="button"
                onClick={handleScrollToProcess}
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] border border-[#A0CBEB] hover:border-[#2D92E2] text-[#172337] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 cursor-pointer"
              >
                <span>See How It Works</span>
                <div className="w-5 h-5 rounded-full bg-[#2D92E2] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
                </div>
              </button>
            </div>

            {/* Left — Trust & Service Highlights Row (Verified Service Data) */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1 text-left">
              {/* Highlight 01: Hyderabad-Wide */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#2D92E2]" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] sm:text-[14px] font-bold text-[#172337] tracking-tight leading-tight">
                    Hyderabad-Wide
                  </span>
                  <span className="text-[11.5px] text-[#55657B] font-normal leading-tight mt-0.5">
                    Enquiries across Hyderabad
                  </span>
                </div>
              </div>

              {/* Vertical Divider */}
              <div className="h-7 w-[1px] bg-[#E3EDF7] hidden sm:block" aria-hidden="true" />

              {/* Highlight 02: Device-Specific Evaluation */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#2D92E2]" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] sm:text-[14px] font-bold text-[#172337] tracking-tight leading-tight">
                    Device-Specific
                  </span>
                  <span className="text-[11.5px] text-[#55657B] font-normal leading-tight mt-0.5">
                    Evaluated on actual details
                  </span>
                </div>
              </div>

              {/* Vertical Divider */}
              <div className="h-7 w-[1px] bg-[#E3EDF7] hidden md:block" aria-hidden="true" />

              {/* Highlight 03: Clear Process */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0">
                  <LaptopIcon className="w-4 h-4 text-[#2D92E2]" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] sm:text-[14px] font-bold text-[#172337] tracking-tight leading-tight">
                    Clear Process
                  </span>
                  <span className="text-[11.5px] text-[#55657B] font-normal leading-tight mt-0.5">
                    From enquiry to payment
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: Clean Four-Stage Selling-Process Visualization (~55%)       */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center relative pt-2 lg:pt-0">
            {/* Ambient Soft Glow Backdrop */}
            <div
              className="absolute -inset-4 bg-gradient-to-tr from-[#2D92E2]/10 via-[#A0CBEB]/15 to-transparent rounded-3xl blur-2xl pointer-events-none -z-10"
              aria-hidden="true"
            />

            {/* Dedicated Clean Process Visual Container */}
            <div className="w-full bg-gradient-to-b from-[#F2F8FD]/90 via-[#F7FAFD]/70 to-white border border-[#DCE9F6] rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 shadow-[0_12px_36px_-12px_rgba(23,35,55,0.06)] relative">
              {/* Card Header Row */}
              <div className="flex items-center justify-between pb-4 mb-4 sm:mb-6 border-b border-[#E3EDF7]/80">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2D92E2] inline-block" />
                  <span className="text-[11px] sm:text-[11.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                    4-Stage Selling Process
                  </span>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] border border-[#2D92E2]/20 text-[#2D92E2] text-[11px] font-semibold tracking-tight">
                  Simple &amp; Clear
                </span>
              </div>

              {/* Desktop & Tablet Curved Arc Visualization (>=640px) */}
              <div className="hidden sm:block relative w-full pt-1 pb-3">
                {/* SVG Curved Blue Path */}
                <svg
                  className="absolute left-0 top-[12px] w-full h-[58px] pointer-events-none overflow-visible"
                  viewBox="0 0 600 58"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="arcGlow" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#2D92E2" stopOpacity="0.15" />
                      <stop offset="50%" stopColor="#2D92E2" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#2D92E2" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                  {/* Subtle Background Glow Track */}
                  <path
                    d="M 75 52 C 145 24, 180 24, 225 24 L 375 24 C 420 24, 455 24, 525 52"
                    stroke="url(#arcGlow)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Dashed Process Line */}
                  <path
                    d="M 75 52 C 145 24, 180 24, 225 24 L 375 24 C 420 24, 455 24, 525 52"
                    stroke="#2D92E2"
                    strokeWidth="2.2"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                  />
                  {/* Mid-way guidance dots */}
                  <circle cx="150" cy="34" r="2.5" fill="#2D92E2" opacity="0.75" />
                  <circle cx="450" cy="34" r="2.5" fill="#2D92E2" opacity="0.75" />
                </svg>

                {/* 4 Process Nodes Grid Overlay */}
                <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                  {PROCESS_STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    // Outer nodes (0, 3) sit slightly lower to match curve (center at y=52 vs y=24)
                    const isOuter = idx === 0 || idx === 3;
                    return (
                      <div
                        key={stage.id}
                        className="flex flex-col items-center text-center group"
                      >
                        {/* Node Icon Circle */}
                        <div
                          className={`w-12 h-12 rounded-2xl bg-white border-2 border-[#2D92E2]/35 shadow-xs flex items-center justify-center text-[#2D92E2] group-hover:border-[#2D92E2] group-hover:bg-[#EBF3FB] group-hover:scale-105 transition-all duration-200 mb-3 ${
                            isOuter ? "mt-7" : "mt-0"
                          }`}
                        >
                          <Icon className="w-5 h-5 text-[#2D92E2] transition-transform duration-200 group-hover:scale-110" />
                        </div>

                        {/* Stage Heading */}
                        <h3 className="text-[13px] sm:text-[13.5px] lg:text-[14px] font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors leading-tight mb-1">
                          {stage.shortTitle}
                        </h3>

                        {/* Stage Description */}
                        <p className="text-[11px] sm:text-[11.5px] text-[#55657B] leading-snug font-normal max-w-[130px]">
                          {stage.shortDesc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Clean Vertical Timeline (<640px) */}
              <div className="sm:hidden relative pl-2 my-1">
                {/* Vertical connecting line */}
                <div
                  className="absolute left-[31px] top-6 bottom-6 w-[2px] border-l-2 border-dashed border-[#2D92E2]/60"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-3">
                  {PROCESS_STAGES.map((stage) => {
                    const Icon = stage.icon;
                    return (
                      <div
                        key={stage.id}
                        className="relative flex items-start gap-3 bg-white p-3 rounded-xl border border-[#E3EDF7] shadow-2xs"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#EBF3FB] border border-[#2D92E2]/30 text-[#2D92E2] flex items-center justify-center shrink-0 z-10 shadow-2xs">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col text-left">
                          <h3 className="text-[13px] font-bold text-[#172337] tracking-tight">
                            {stage.shortTitle}
                          </h3>
                          <p className="text-[11.5px] text-[#55657B] leading-snug mt-0.5">
                            {stage.shortDesc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Assurance Strip */}
              <div className="pt-3.5 mt-5 border-t border-[#E3EDF7]/80 flex flex-wrap items-center justify-between gap-2.5 text-[11.5px] text-[#55657B]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2D92E2] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-[#172337]">Transparent Steps</span>
                  <span className="text-[#A0CBEB]">•</span>
                  <span>No hidden deductions</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#2D92E2]">
                  <MapPin className="w-3.5 h-3.5 text-[#2D92E2] shrink-0" aria-hidden="true" />
                  <span>Enquiries across Hyderabad</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LOWER FOUR-STAGE PROCESS STRIP (Directly beneath main hero)               */}
        {/* ========================================================================= */}
        <div
          id="process-strip"
          className="w-full bg-white border border-[#E3EDF7] rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 shadow-2xs mb-5 sm:mb-6 scroll-mt-24"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF7]/80">
            {PROCESS_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.id}
                  className="flex flex-col justify-between pt-4 sm:pt-0 sm:px-4 lg:px-4 first:pt-0 first:px-0 text-left group"
                >
                  {/* Top Bar: Icon + Number Badge */}
                  <div className="flex items-center justify-between w-full mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shadow-2xs group-hover:scale-105 transition-transform duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] font-bold tracking-tight select-none font-sans">
                      {stage.stepNum}
                    </span>
                  </div>

                  {/* Heading & Description */}
                  <div className="flex flex-col mb-4">
                    <h3 className="text-[16px] sm:text-[17px] font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors duration-200">
                      {stage.fullTitle}
                    </h3>
                    <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-relaxed mt-1.5 font-normal">
                      {stage.fullDesc}
                    </p>
                  </div>

                  {/* Arrow Action Navigation */}
                  <div className="mt-auto pt-1 flex items-center justify-start">
                    <Link
                      href={stage.actionHref}
                      className="w-8 h-8 rounded-full border border-[#2D92E2]/30 group-hover:border-[#2D92E2] group-hover:bg-[#2D92E2] flex items-center justify-center text-[#2D92E2] group-hover:text-white transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20"
                      aria-label={`${stage.fullTitle} - ${stage.fullDesc}`}
                    >
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LOWER INFORMATION / SERVICE PILLARS STRIP                                 */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#E3EDF7] rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF7]/80">
            {/* 01 — Device Enquiries */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-3 sm:pt-0 sm:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <LaptopIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  DEVICE ENQUIRIES
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Laptops, desktops and computer components.
                </p>
              </div>
            </div>

            {/* 02 — Personal & Business */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <UsersIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  PERSONAL &amp; BUSINESS
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Individual and bulk enquiries across Hyderabad.
                </p>
              </div>
            </div>

            {/* 03 — Hyderabad Coverage */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <MapPin
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  HYDERABAD COVERAGE
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Serving customers across the city.
                </p>
              </div>
            </div>

            {/* 04 — Individual Evaluation */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  INDIVIDUAL EVALUATION
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Device details reviewed before an offer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
