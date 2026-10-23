"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "@/components/Icons";

/* ============================================================== */
/* Internal SVG Icons                                             */
/* ============================================================== */

function InfoCircleIcon({
  className = "w-5 h-5",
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
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function FileCheckIcon({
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
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function DeviceIcon({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="12" x="3" y="4" rx="2" />
      <line x1="2" x2="22" y1="20" y2="20" />
    </svg>
  );
}

function ChipIcon({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="12" height="12" x="6" y="6" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  );
}

function SparkleDotIcon({
  className = "w-3.5 h-3.5",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

/* ============================================================== */
/* Type Definitions & Data                                        */
/* ============================================================== */

export interface TimelineStage {
  stepNum: string;
  stageLabel: string;
  title: string;
  description: string;
  highlightDetail: string;
}

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    stepNum: "01",
    stageLabel: "STAGE 01",
    title: "We Receive Your Enquiry",
    description:
      "Your submitted device and contact details are brought together for review.",
    highlightDetail: "Direct confirmation • Verified device profile",
  },
  {
    stepNum: "02",
    stageLabel: "STAGE 02",
    title: "We Review the Information",
    description:
      "We assess what's shared and may contact you if any details need clarification.",
    highlightDetail: "Evaluation of model, specs & physical condition",
  },
  {
    stepNum: "03",
    stageLabel: "STAGE 03",
    title: "We Discuss the Offer",
    description:
      "When an offer is possible, our team explains it and the available next steps.",
    highlightDetail: "Transparent rationale • Doorstep pickup in Hyderabad",
  },
];

/* ============================================================== */
/* Subcomponent 1: Left-Side Midnight Navy Enquiry Visual         */
/* ============================================================== */

export function EnquiryHandoffVisual() {
  return (
    <div className="w-full lg:w-[46%] xl:w-[45%] flex flex-col justify-start shrink-0">
      <div className="relative w-full rounded-2xl sm:rounded-3xl bg-[#172337] p-6 sm:p-8 md:p-10 border border-[#233550] shadow-xl shadow-[#172337]/8 overflow-hidden group">
        {/* Subtle Ambient Radial Highlight */}
        <div
          className="absolute -top-24 -right-24 w-80 h-80 bg-[#2D92E2]/15 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#A0CBEB]/10 rounded-full blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Panel Eyebrow & Live Status Indicator */}
        <div className="relative z-10 flex items-center justify-between mb-4 sm:mb-5">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-[#2D92E2] inline-block shrink-0 animate-pulse"
              aria-hidden="true"
            />
            <span className="text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] text-[#A0CBEB] uppercase font-sans">
              THE ENQUIRY HANDOFF
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1D2B42] border border-[#2D4160] text-[#A0CBEB] text-[10.5px] font-semibold tracking-tight">
            <SparkleDotIcon className="w-2.5 h-2.5 text-[#2D92E2]" />
            Direct Intake
          </span>
        </div>

        {/* Panel Heading */}
        <h3 className="relative z-10 text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight mb-2 leading-tight">
          Your details, in one place.
        </h3>
        <p className="relative z-10 text-[#8DA3BE] text-[13.5px] sm:text-[14px] leading-relaxed mb-6 font-normal">
          Submitted information is organized clearly so our technical team can review it without delay.
        </p>

        {/* ============================================================== */}
        {/* Illustrative Submitted-Enquiry Card Surface                    */}
        {/* ============================================================== */}
        <div className="relative z-10 w-full rounded-xl sm:rounded-2xl bg-[#1D2B42] border border-[#2D4160]/85 p-5 sm:p-6 shadow-inner text-left transition-all duration-300 group-hover:border-[#2D92E2]/50">
          {/* Card Top Bar: "Device enquiry" with Status Pill */}
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#2D4160]/80">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#172337] border border-[#2D4160] flex items-center justify-center text-[#2D92E2] shrink-0">
                <FileCheckIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <span className="text-[14px] sm:text-[14.5px] font-bold text-[#FFFFFF] tracking-tight">
                Device enquiry
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#172337] text-[#2D92E2] text-[11px] font-semibold border border-[#2D4160]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D92E2]" />
              Ready for Review
            </span>
          </div>

          {/* Three Compact Parameter Groups */}
          <div className="space-y-3.5">
            {/* 1. Device Type */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.1em] text-[#A0CBEB] uppercase font-sans">
                Device type
              </span>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#172337]/90 border border-[#2A3C58]">
                <DeviceIcon className="w-4 h-4 text-[#A0CBEB] shrink-0" />
                <span className="text-[12.5px] sm:text-[13px] text-[#F6F9FC] font-medium tracking-tight">
                  Laptop / Desktop / Component
                </span>
              </div>
            </div>

            {/* 2. Specifications */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.1em] text-[#A0CBEB] uppercase font-sans">
                Specifications
              </span>
              <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-lg bg-[#172337]/90 border border-[#2A3C58]">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1D2B42] text-[#E3EDF7] text-[11px] font-medium border border-[#2D4160]/60">
                  <ChipIcon className="w-3 h-3 text-[#2D92E2]" />
                  Processor &amp; Generation
                </span>
                <span className="px-2 py-0.5 rounded bg-[#1D2B42] text-[#E3EDF7] text-[11px] font-medium border border-[#2D4160]/60">
                  RAM &amp; Storage
                </span>
                <span className="px-2 py-0.5 rounded bg-[#1D2B42] text-[#E3EDF7] text-[11px] font-medium border border-[#2D4160]/60">
                  Dedicated GPU
                </span>
              </div>
            </div>

            {/* 3. Condition */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.1em] text-[#A0CBEB] uppercase font-sans">
                Condition
              </span>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#172337]/90 border border-[#2A3C58]">
                <span className="text-[12px] sm:text-[12.5px] text-[#E3EDF7] font-medium">
                  Working Status &amp; Cosmetic Grade
                </span>
                <span className="px-2 py-0.5 rounded bg-[#2D92E2]/15 text-[#A0CBEB] text-[10.5px] font-bold uppercase tracking-wide border border-[#2D92E2]/30">
                  Documented
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Verification Label */}
        <div className="relative z-10 flex items-center gap-3 pt-5 mt-5 border-t border-[#2D4160]/75">
          <div className="w-8 h-8 rounded-full bg-[#1D2B42] border border-[#2D4160] flex items-center justify-center text-[#2D92E2] shrink-0">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[12.5px] sm:text-[13px] font-semibold text-[#FFFFFF] tracking-tight">
              Prepared for individual review
            </span>
            <span className="text-[11px] sm:text-[11.5px] text-[#8DA3BE]">
              Evaluated directly by Laptop Becho specialists in Hyderabad
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Subcomponent 2: Right-Side Three-Stage Timeline                */
/* ============================================================== */

export function EnquiryReviewTimeline() {
  return (
    <div className="w-full lg:w-[54%] xl:w-[55%] flex flex-col justify-start flex-1 text-left">
      <div className="relative pl-1 sm:pl-2">
        {/* Timeline Items */}
        <div className="space-y-0">
          {TIMELINE_STAGES.map((stage, idx) => {
            const isLast = idx === TIMELINE_STAGES.length - 1;

            return (
              <div
                key={stage.stepNum}
                className="relative flex items-start gap-4 sm:gap-6 group"
              >
                {/* Marker & Vertical Connecting Line Column */}
                <div className="relative flex flex-col items-center shrink-0">
                  {/* Circular Numbered Marker */}
                  <div className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#EBF3FB] border border-[#2D92E2]/35 flex items-center justify-center text-[#2D92E2] font-extrabold text-[13.5px] sm:text-[14.5px] tracking-tight font-sans shadow-xs transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#2D92E2] group-hover:text-white">
                    {stage.stepNum}
                  </div>

                  {/* Vertical Connecting Line (Light Ice Blue) */}
                  {!isLast && (
                    <div
                      className="w-[2px] bg-[#E3EDF7] flex-1 my-2 min-h-[70px] sm:min-h-[80px]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Content Block */}
                <div
                  className={`flex-1 text-left pt-1.5 ${
                    !isLast ? "pb-8 sm:pb-10" : "pb-2"
                  }`}
                >
                  {/* Stage Eyebrow */}
                  <span className="block text-[11px] font-bold tracking-[0.14em] text-[#2D92E2] uppercase font-sans mb-1">
                    {stage.stageLabel}
                  </span>

                  {/* Stage Heading */}
                  <h3 className="text-[19px] sm:text-[21px] md:text-[22px] font-extrabold text-[#172337] tracking-tight mb-2 group-hover:text-[#2D92E2] transition-colors duration-200">
                    {stage.title}
                  </h3>

                  {/* Stage Description */}
                  <p className="text-[#55657B] text-[14px] sm:text-[15px] leading-relaxed mb-3 font-normal max-w-[560px]">
                    {stage.description}
                  </p>

                  {/* Supporting Detail Highlight Pill */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F9FC] border border-[#E3EDF7] text-[#475569] text-[11.5px] sm:text-[12px] font-medium tracking-tight">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D92E2] shrink-0" />
                    <span>{stage.highlightDetail}</span>
                  </div>

                  {/* Subtle Horizontal Separator between stages */}
                  {!isLast && (
                    <div
                      className="w-full h-[1px] bg-[#E3EDF7]/70 mt-6"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Subcomponent 3: Bottom Information & Action Strip              */
/* ============================================================== */

export function AfterSubmissionActions() {
  return (
    <div className="w-full bg-[#F6F9FC] border border-[#E3EDF7] rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 shadow-2xs">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8">
        {/* Left Side: Useful to know highlight */}
        <div className="flex items-center gap-3.5 sm:gap-4 text-left">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] border border-[#2D92E2]/25 flex items-center justify-center shrink-0 shadow-xs text-[#2D92E2]">
            <InfoCircleIcon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col text-left">
            <h4 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.1em] text-[#172337] uppercase font-sans">
              Useful to know
            </h4>
            <p className="text-[#55657B] text-[13px] sm:text-[14px] leading-snug mt-0.5 font-normal">
              Accurate model and condition details help us review your enquiry.
            </p>
          </div>
        </div>

        {/* Right Side: Dual Functional Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Primary CTA */}
          <Link
            href="/sell"
            className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14px] sm:text-[14.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
          >
            <span>Get My Quote</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
              aria-hidden="true"
            />
          </Link>

          {/* Secondary CTA */}
          <Link
            href="/help"
            className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] border border-[#E3EDF7] hover:border-[#2D92E2]/50 text-[14px] sm:text-[14.5px] font-semibold tracking-tight shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 cursor-pointer"
          >
            <span>Have questions?</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Main Export: Section 03 — After You Submit                     */
/* ============================================================== */

export function AfterSubmissionSection() {
  return (
    <section
      id="after-submission"
      aria-labelledby="after-submission-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ============================================================== */}
        {/* Upper Introduction: Editorial Heading + Supporting Paragraph   */}
        {/* ============================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {/* Headline & Eyebrow on the left */}
          <div className="flex flex-col text-left max-w-[820px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                THE BECHO WAY / SECTION 03
              </span>
            </div>

            {/* Headline */}
            <h2
              id="after-submission-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.06]"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 4.65rem)",
              }}
            >
              <span className="block text-[#172337]">You hit submit.</span>
              <span className="block text-[#2D92E2]">
                Here&apos;s what happens next.
              </span>
            </h2>
          </div>

          {/* Concise Supporting Paragraph toward the right */}
          <div className="max-w-[460px] text-left lg:pb-2">
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[16.5px] leading-[1.65] font-normal">
              Once we have your device details, our team can review your enquiry and discuss the next steps with you. Here&apos;s what to expect.
            </p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* Middle Content: Two-Column Composition                        */}
        {/* Left: Midnight Navy Visual Panel (~45%)                        */}
        {/* Right: Three-Stage Editorial Timeline (~55%)                   */}
        {/* ============================================================== */}
        <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-12 xl:gap-16 mb-12 sm:mb-16 lg:mb-20">
          {/* Left: Signature Midnight Navy Enquiry Handoff Visual */}
          <EnquiryHandoffVisual />

          {/* Right: Clean Three-Stage Vertical Timeline */}
          <EnquiryReviewTimeline />
        </div>

        {/* ============================================================== */}
        {/* Bottom Information Strip & Functional CTAs                     */}
        {/* ============================================================== */}
        <AfterSubmissionActions />
      </div>
    </section>
  );
}
