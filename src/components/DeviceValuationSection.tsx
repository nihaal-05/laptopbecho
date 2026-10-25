"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  LaptopIcon,
  CpuIcon,
  ConditionIcon,
  BarChartIcon,
  SlidersIcon,
  TagIcon,
} from "./Icons";
import { useInView, useReducedMotion, MOTION_TOKENS } from "@/lib/motion";

interface DeviceValuationSectionProps {
  onOpenQuote?: () => void;
}

interface FactorItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function DeviceValuationSection({ onOpenQuote }: DeviceValuationSectionProps) {
  const [gridRef, inView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const prefersReduced = useReducedMotion();

  const valuationFactors: FactorItem[] = [
    {
      id: "brand-model",
      title: "Brand & Model",
      description: "Popular and higher-demand models generally get better value.",
      icon: LaptopIcon,
    },
    {
      id: "specifications",
      title: "Specifications",
      description: "Processor, RAM, storage and other hardware specs matter.",
      icon: CpuIcon,
    },
    {
      id: "condition",
      title: "Condition",
      description: "Physical condition, screen, keyboard, ports and overall functionality.",
      icon: ConditionIcon,
    },
    {
      id: "age",
      title: "Age",
      description: "Newer devices usually have higher resale value.",
      icon: BarChartIcon,
    },
    {
      id: "accessories",
      title: "Accessories",
      description: "Original charger and accessories can positively affect the offer.",
      icon: SlidersIcon,
    },
    {
      id: "market-demand",
      title: "Market Demand",
      description: "Current market demand for your model also influences the price.",
      icon: TagIcon,
    },
  ];

  return (
    <section
      id="valuation-factors"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-[#F8FAFD] border-t border-[#EDF4FA] overflow-hidden"
      aria-label="What Determines Your Device's Value"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* ============================================================== */}
          {/* LEFT & CENTER: Heading, Copy, 3x2 Card Grid, and CTA           */}
          {/* ============================================================== */}
          <div className="lg:col-span-8 flex flex-col justify-center z-10">
            {/* Main Headline */}
            <h2 className="text-[38px] sm:text-[48px] md:text-[56px] lg:text-[60px] xl:text-[64px] font-[900] tracking-[-0.04em] leading-[1.06] mb-4 sm:mb-5">
              <span className="block text-[#172337]">Get a fair price</span>
              <span className="block text-[#42A0E7]">based on real factors.</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-[1.6] max-w-xl font-normal mb-8 sm:mb-10">
              Looking to understand your <strong className="font-semibold text-[#172337]">laptop resale value in Hyderabad</strong>? We evaluate hardware specifications, generation, cosmetic condition, and market demand to provide a transparent offer.
            </p>

            {/* Six Valuation Factors Grid (Staggered Scroll Entrance) */}
            <div
              ref={gridRef}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4 mb-8 sm:mb-10"
            >
              {valuationFactors.map((factor, idx) => {
                const IconComponent = factor.icon;
                const staggerDelay = idx * 50;

                return (
                  <div
                    key={factor.id}
                    className="group flex items-start gap-3.5 p-4 rounded-2xl bg-white/95 border border-[#DFEBF6] hover:border-[#BFDBFE] hover:shadow-[0_4px_16px_-4px_rgba(23,35,55,0.06)] hover:-translate-y-1 transition-all duration-220 cursor-default"
                    style={
                      prefersReduced
                        ? {}
                        : {
                            opacity: inView ? 1 : 0,
                            transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
                            transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${staggerDelay}ms, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${staggerDelay}ms, border-color 200ms, box-shadow 200ms`,
                          }
                    }
                  >
                    {/* Small Sky Blue icon inside pale-blue container */}
                    <div className="w-11 h-11 rounded-xl bg-[#E8F3FA] text-[#42A0E7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#DEEFFC] group-hover:scale-105 transition-all duration-200">
                      <IconComponent className="w-5 h-5 text-[#42A0E7]" />
                    </div>

                    {/* Title and Description */}
                    <div className="min-w-0 pr-1">
                      <h3 className="text-[15px] font-[800] text-[#172337] tracking-tight leading-snug mb-1 group-hover:text-[#42A0E7] transition-colors">
                        {factor.title}
                      </h3>
                      <p className="text-[12.5px] sm:text-[13px] text-[#5A687D] leading-[1.5] font-normal">
                        {factor.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA Row */}
            <div className="flex items-center">
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] text-white text-[14.5px] sm:text-[15px] font-semibold tracking-tight shadow-md hover:bg-[#233550] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: Realistic Premium Laptop Photography                    */}
          {/* ============================================================== */}
          <div className="lg:col-span-4 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="relative w-full max-w-[420px] lg:max-w-none rounded-2xl lg:rounded-none overflow-hidden group">
              <div className="relative aspect-[3/4.4] sm:aspect-[3/4] lg:aspect-[3/4.6] w-full">
                <Image
                  src="/images/section03-laptop-clean.png"
                  alt="Dell premium laptop condition and hardware valuation inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain object-center lg:object-right select-none pointer-events-none drop-shadow-sm transition-transform duration-500 group-hover:scale-[1.015]"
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

export default DeviceValuationSection;
