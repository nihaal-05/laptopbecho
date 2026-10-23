"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, FileTextIcon } from "@/components/Icons";

/* ============================================================== */
/* Internal SVG Icons                                             */
/* ============================================================== */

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

function LockSecurityIcon({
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
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/* ============================================================== */
/* Type Definitions & Data                                        */
/* ============================================================== */

export interface SaleStageItem {
  id: string;
  stepNum: string;
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  supportingPoints: string[];
}

export const SALE_STAGES: SaleStageItem[] = [
  {
    id: "stage-01",
    stepNum: "01",
    title: "Agree on the Offer",
    description:
      "We discuss the proposed offer with you so you can decide whether to proceed.",
    image: "/images/tbw-sec04-card1-offer.png",
    imageWidth: 140,
    imageHeight: 102,
    supportingPoints: [
      "Understand the proposed value",
      "Discuss questions before accepting",
    ],
  },
  {
    id: "stage-02",
    stepNum: "02",
    title: "Confirm Handover Arrangements",
    description:
      "If you accept the offer, our team discusses the available options for handing over your device.",
    image: "/images/tbw-sec04-card2-handover.png",
    imageWidth: 140,
    imageHeight: 102,
    supportingPoints: [
      "Confirm the agreed arrangement",
      "Prepare the device for handover",
    ],
  },
  {
    id: "stage-03",
    stepNum: "03",
    title: "Confirm Payment Terms",
    description:
      "Before completing the transaction, the payment method and relevant conditions are confirmed.",
    image: "/images/tbw-sec04-card3-payment.png",
    imageWidth: 140,
    imageHeight: 102,
    supportingPoints: [
      "Understand the payment arrangement",
      "Confirm the agreed transaction terms",
    ],
  },
  {
    id: "stage-04",
    stepNum: "04",
    title: "Complete the Sale",
    description:
      "Once the agreed conditions are met and payment is confirmed, the sale can be completed.",
    image: "/images/tbw-sec04-card4-complete.png",
    imageWidth: 140,
    imageHeight: 102,
    supportingPoints: [
      "Confirm device handover",
      "Receive transaction confirmation where available",
    ],
  },
];

/* ============================================================== */
/* Subcomponent 1: Left-Side Copy & Product Photography           */
/* ============================================================== */

export function SaleHandoverVisual() {
  return (
    <div className="w-full lg:w-[48%] flex flex-col justify-start text-left shrink-0">
      {/* Section Eyebrow */}
      <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
        <span
          className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
          aria-hidden="true"
        />
        <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
          THE BECHO WAY / SECTION 04
        </span>
      </div>

      {/* Main Headline: Completing the sale. */}
      <h2
        id="completing-the-sale-heading"
        className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
        style={{
          fontSize: "clamp(2.35rem, 4.2vw, 4.75rem)",
        }}
      >
        <span className="block text-[#172337]">Completing</span>
        <span className="block text-[#2D92E2]">the sale.</span>
      </h2>

      {/* Supporting Copy */}
      <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[530px] mb-6 sm:mb-8 font-normal">
        Once you agree to an offer, we&apos;ll discuss the handover arrangements and payment terms so you know what to expect before completing the sale.
      </p>

      {/* Realistic Product Composition Photography */}
      <div className="relative w-full max-w-[520px] group">
        {/* Soft Ice Blue ambient background geometry */}
        <div
          className="absolute w-[440px] h-[320px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-6 -left-6"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full">
          <Image
            src="/images/tbw-sec04-hero-devices.png"
            alt="Laptop Becho device handover box, modern laptop, desktop tower, confirmation smartphone and documents"
            width={494}
            height={275}
            priority
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 494px"
            className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Subcomponent 2: Right-Side Four-Stage Process Timeline         */
/* ============================================================== */

export function SaleStage({
  stage,
  isLast,
}: {
  stage: SaleStageItem;
  isLast: boolean;
}) {
  return (
    <div className="relative flex items-center gap-3 sm:gap-4 md:gap-5 w-full">
      {/* Vertical Timeline Marker & Connecting Line */}
      <div className="relative flex flex-col items-center shrink-0 self-stretch justify-center">
        {/* Sky Blue Numbered Marker */}
        <div className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EBF3FB] border border-[#2D92E2]/35 flex items-center justify-center text-[#2D92E2] font-bold text-[12.5px] sm:text-[13.5px] tracking-tight font-sans shadow-2xs">
          {stage.stepNum}
        </div>

        {/* Fine Connecting Line */}
        {!isLast && (
          <div
            className="absolute top-[50%] bottom-[-50%] w-[1.5px] bg-[#E3EDF7] -z-0"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Stage Surface Card */}
      <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 p-4 sm:p-5 bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/40 rounded-2xl shadow-2xs transition-all duration-200 group text-left">
        {/* Small Photographic Thumbnail */}
        <div className="w-full sm:w-[130px] md:w-[140px] h-[95px] sm:h-[98px] rounded-xl overflow-hidden shrink-0 bg-[#F6F9FC] border border-[#E3EDF7]/70 relative flex items-center justify-center">
          <Image
            src={stage.image}
            alt={`${stage.title} process illustration`}
            width={stage.imageWidth}
            height={stage.imageHeight}
            unoptimized
            className="w-full h-full object-cover select-none transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Content Column */}
        <div className="flex-1 flex flex-col text-left">
          <h3 className="text-[17px] sm:text-[18px] md:text-[19px] font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors duration-200">
            {stage.title}
          </h3>
          <p className="text-[#55657B] text-[13px] sm:text-[13.5px] leading-snug mt-1 mb-2.5 font-normal">
            {stage.description}
          </p>

          {/* Two Supporting Points with Blue Checkmarks */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-1.5 sm:gap-x-4 sm:gap-y-1">
            {stage.supportingPoints.map((point, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <BlueCheckCircle
                  className="w-3.5 h-3.5 text-[#2D92E2] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[11.5px] sm:text-[12px] text-[#475569] font-medium tracking-tight">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SaleCompletionTimeline() {
  return (
    <div className="w-full lg:w-[52%] flex flex-col justify-start flex-1">
      {/* Top Directory Bar */}
      <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
        <div className="flex items-center gap-2.5">
          <span
            className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
            aria-hidden="true"
          />
          <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
            HOW WE COMPLETE THE PROCESS
          </span>
        </div>

        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] font-bold tracking-tight select-none font-sans">
          04 STEPS
        </span>
      </div>

      {/* Four Vertically Aligned Stages */}
      <div className="flex flex-col space-y-3.5 sm:space-y-4">
        {SALE_STAGES.map((stage, idx) => (
          <SaleStage
            key={stage.id}
            stage={stage}
            isLast={idx === SALE_STAGES.length - 1}
          />
        ))}
      </div>

      {/* Subtle Device Preparation Guidance Note */}
      <div className="mt-5 p-3.5 sm:p-4 rounded-xl bg-[#F6F9FC] border border-[#E3EDF7] flex items-center gap-3 text-left">
        <div className="w-7 h-7 rounded-full bg-[#EBF3FB] border border-[#2D92E2]/30 flex items-center justify-center text-[#2D92E2] shrink-0">
          <LockSecurityIcon className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <p className="text-[12px] sm:text-[12.5px] text-[#55657B] leading-snug font-normal">
          <strong className="text-[#172337] font-semibold">Device preparation tip: </strong>
          Before handing over a laptop or desktop, back up your important files and sign out of personal accounts.
        </p>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Subcomponent 3: Bottom Information & CTA Strip                 */
/* ============================================================== */

export function SaleCompletionActions() {
  return (
    <div className="w-full bg-white border border-[#E3EDF7] rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 shadow-2xs">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8">
        {/* Left: Important to know */}
        <div className="flex items-center gap-3.5 sm:gap-4 text-left flex-1">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs text-[#172337]">
            <FileTextIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true" />
          </div>
          <div className="flex flex-col text-left">
            <h4 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
              Important to know
            </h4>
            <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
              Final arrangements depend on the device evaluation and mutually agreed terms.
            </p>
          </div>
        </div>

        {/* Center: Have questions? */}
        <div className="flex items-center gap-3.5 sm:gap-4 text-left flex-1 border-t lg:border-t-0 lg:border-l border-[#E3EDF7]/80 pt-4 lg:pt-0 lg:pl-6">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs text-[#172337]">
            <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true" />
          </div>
          <div className="flex flex-col text-left">
            <h4 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
              Have questions?
            </h4>
            <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
              Our team can explain the process before you proceed.
            </p>
          </div>
        </div>

        {/* Right: Functional Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto shrink-0 border-t lg:border-t-0 border-[#E3EDF7]/80 pt-4 lg:pt-0">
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
            <span>Contact Our Team</span>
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
/* Main Export: Section 04 — Completing the Sale                  */
/* ============================================================== */

export function CompletingTheSaleSection() {
  return (
    <section
      id="completing-the-sale"
      aria-labelledby="completing-the-sale-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Main Two-Column Balanced Composition */}
        <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-10 xl:gap-14 mb-12 sm:mb-16 lg:mb-20">
          {/* Left: Headline + Intro + Product Composition (~48%) */}
          <SaleHandoverVisual />

          {/* Right: Four-Stage Timeline Process (~52%) */}
          <SaleCompletionTimeline />
        </div>

        {/* Bottom Information & Functional Action Strip */}
        <SaleCompletionActions />
      </div>
    </section>
  );
}
