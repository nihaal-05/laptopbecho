"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  LaptopIcon,
  HeadsetIcon,
  FileTextIcon,
  MessageSquareIcon,
  StorageStackIcon,
  ArrowRight,
} from "@/components/Icons";
import { HyderabadCoverageNetwork } from "@/components/HyderabadCoverageNetwork";

export interface ServiceBenefit {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface BottomInfoItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface HyderabadCoverageSectionProps {
  onOpenQuote?: () => void;
  benefits?: ServiceBenefit[];
  bottomItems?: BottomInfoItem[];
}

export const DEFAULT_SERVICE_BENEFITS: ServiceBenefit[] = [
  {
    id: "hyderabad-wide",
    title: "Hyderabad Wide",
    description: "Serving customers across the city.",
    icon: MapPin,
  },
  {
    id: "simple-process",
    title: "Simple Process",
    description: "Clear steps from enquiry to completion.",
    icon: FileTextIcon,
  },
  {
    id: "local-support",
    title: "Local Support",
    description: "Talk to our team when you need help.",
    icon: MessageSquareIcon,
  },
  {
    id: "device-coverage",
    title: "Device Coverage",
    description: "Laptops, desktops, RAM, SSD and HDD.",
    icon: LaptopIcon,
  },
];

export const DEFAULT_BOTTOM_ITEMS: BottomInfoItem[] = [
  {
    id: "coverage",
    label: "Hyderabad Wide",
    icon: MapPin,
  },
  {
    id: "buying",
    label: "Laptop & Desktop Buying",
    icon: LaptopIcon,
  },
  {
    id: "components",
    label: "RAM / SSD / HDD",
    icon: StorageStackIcon,
  },
  {
    id: "support",
    label: "Local Support",
    icon: HeadsetIcon,
  },
];

export function HyderabadCoverageSection({
  onOpenQuote,
  benefits = DEFAULT_SERVICE_BENEFITS,
  bottomItems = DEFAULT_BOTTOM_ITEMS,
}: HyderabadCoverageSectionProps) {
  return (
    <section
      id="hyderabad-service-coverage"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-[#172337] text-white overflow-hidden"
      aria-label="Hyderabad-Wide Service Coverage"
    >
      {/* Background Architectural Ambient Tone */}
      <div
        className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-gradient-to-bl from-[#213550]/40 via-[#1B2B43]/20 to-transparent pointer-events-none rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* UPPER AREA: Two-Column Composition (Left Content, Right Map)   */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 sm:mb-18 lg:mb-20">
          {/* ------------------------------------------------------------ */}
          {/* LEFT COLUMN: Eyebrow, H2, Copy, 2x2 Benefits, Actions        */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-6 flex flex-col justify-center lg:pr-6 lg:border-r lg:border-[#223652]/70">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3.5 sm:mb-4">
              <span
                className="w-7 sm:w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.16em] text-[#A0CBEB] uppercase font-sans">
                HYDERABAD SERVICE
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-[38px] sm:text-[50px] md:text-[58px] lg:text-[62px] xl:text-[66px] font-[900] tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">
              <span className="block text-white">Across Hyderabad,</span>
              <span className="block text-[#42A0E7]">we&apos;re here to help.</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#A9C7DF] text-[15.5px] sm:text-[16.5px] leading-[1.62] max-w-xl font-normal mb-8 sm:mb-10">
              Laptop Becho helps you sell laptops, desktops and parts with simple local support
              across Hyderabad. No complicated process, just a clearer way to get started.
            </p>

            {/* ---------------------------------------------------------- */}
            {/* 2x2 CORE BENEFITS GRID                                     */}
            {/* ---------------------------------------------------------- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-10 sm:mb-12">
              {benefits.map((benefit) => {
                const IconComponent = benefit.icon;
                return (
                  <div key={benefit.id} className="flex items-start gap-3.5 sm:gap-4">
                    {/* Soft circular icon container */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#2D4566] bg-[#1A2C46]/60 flex items-center justify-center flex-shrink-0 text-[#42A0E7] shadow-inner">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col">
                      <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-white tracking-tight mb-0.5">
                        {benefit.title}
                      </h3>
                      <p className="text-[13px] sm:text-[13.5px] text-[#8EAEC9] leading-[1.48]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ---------------------------------------------------------- */}
            {/* CONVERSION ACTIONS (Primary Pill Button + Secondary Link)  */}
            {/* ---------------------------------------------------------- */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              <button
                type="button"
                onClick={onOpenQuote}
                className="group inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#82BCED] text-[#172337] text-[15px] sm:text-[16px] font-bold hover:bg-[#A3D2F7] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82BCED]"
              >
                <span>Get My Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <Link
                href="/help"
                className="text-white hover:text-[#A0CBEB] text-[14.5px] sm:text-[15px] font-semibold underline underline-offset-4 decoration-white/40 hover:decoration-[#A0CBEB] transition-colors duration-200"
              >
                Contact our team
              </Link>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* RIGHT COLUMN: Hyderabad Service Network Connectivity Visual  */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-6 flex items-center justify-center w-full lg:pl-2">
            <HyderabadCoverageNetwork />
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOWER AREA: Full-Width Thin Information Strip                  */}
        {/* ============================================================== */}
        <div className="w-full pt-7 sm:pt-8 border-t border-[#233A58]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-[#233A58]">
            {bottomItems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 sm:gap-4 lg:px-6 first:lg:pl-0 last:lg:pr-0"
                >
                  <div className="text-[#A0CBEB] flex-shrink-0">
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-[13.5px] sm:text-[14.5px] font-semibold text-white tracking-wide">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HyderabadCoverageSection;
