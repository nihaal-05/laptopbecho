"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  LaptopIcon,
  DesktopIcon,
  CpuIcon,
  MapPin,
} from "@/components/Icons";
import { useInView, useReducedMotion, MOTION_TOKENS } from "@/lib/motion";

interface FinalCTASectionProps {
  onOpenQuote?: () => void;
}

interface ServiceHighlight {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    id: "laptops",
    title: "Laptops",
    subtitle: "All major brands",
    icon: LaptopIcon,
  },
  {
    id: "desktops",
    title: "Desktops",
    subtitle: "PCs & workstations",
    icon: DesktopIcon,
  },
  {
    id: "components",
    title: "RAM / SSD / HDD",
    subtitle: "Supported component types",
    icon: CpuIcon,
  },
  {
    id: "hyderabad",
    title: "Hyderabad-Wide Service",
    subtitle: "Across all major areas",
    icon: MapPin,
  },
];

export function FinalCTASection({ onOpenQuote }: FinalCTASectionProps) {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.12 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      aria-label="Get My Quote - Laptop Becho"
      className="w-full bg-white relative pt-16 sm:pt-20 md:pt-24 pb-14 sm:pb-18 overflow-hidden select-text"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        {/* ============================================================== */}
        {/* TOP ROW: Two-column layout (Headline + Laptops composition)    */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Eyebrow, Main Headline, Paragraph, Actions */}
          <div
            className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center"
            style={
              prefersReduced
                ? {}
                : {
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                    transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease}, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease}`,
                  }
            }
          >
            {/* Main Headline */}
            <h2 className="text-[40px] sm:text-[54px] md:text-[64px] lg:text-[70px] xl:text-[78px] font-[900] tracking-[-0.04em] leading-[1.02] text-[#172337] mb-5 sm:mb-6">
              <span>Your old tech.</span>
              <br />
              <span className="text-[#1880E6]">A fresh start.</span>
            </h2>

            {/* Supporting Text */}
            <p className="text-[15.5px] sm:text-[17px] md:text-[18px] leading-[1.6] text-[#55657B] font-normal max-w-[540px] mb-8 sm:mb-10">
              Ready to sell your used laptop, desktop or computer components? Tell us
              about your device and request an offer.
            </p>

            {/* Actions Row */}
            <div className="flex items-center flex-wrap gap-4 sm:gap-6">
              {/* Primary Quote Button */}
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#A0CBEB] text-[#172337] text-[15.5px] sm:text-[16px] font-bold tracking-tight shadow-sm hover:bg-[#8ec2ea] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A0CBEB]/60"
              >
                <span>Get My Quote</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                  aria-hidden="true"
                />
              </Link>

              {/* Subtle Divider (Desktop) */}
              <span
                className="hidden sm:inline-block h-7 w-px bg-[#D6E3F0]"
                aria-hidden="true"
              />

              {/* Secondary Help Action Link */}
              <Link
                href="/help"
                className="group inline-flex items-center gap-1.5 text-[15px] sm:text-[15.5px] font-bold text-[#172337] hover:text-[#1880E6] transition-colors py-2 relative"
              >
                <span className="relative">
                  Need a hand?
                  <span
                    className="absolute -bottom-0.5 left-0 w-full h-[1.5px] bg-[#1880E6] origin-left transition-transform duration-200"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[17px] text-[#1880E6] transition-transform duration-200 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Hardware Artwork */}
          <div
            className="lg:col-span-5 xl:col-span-5 relative flex items-center justify-center lg:justify-end"
            style={
              prefersReduced
                ? {}
                : {
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                    transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} 100ms, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} 100ms`,
                  }
            }
          >
            <div className="relative w-full max-w-[560px] lg:max-w-none group">
              <Image
                src="/images/sell-hero-composition.png"
                alt="Used laptops, desktop PC tower and computer components ready for evaluation in Hyderabad"
                width={540}
                height={270}
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-sm transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM ROW: Clean Minimal Service Information Strip            */}
        {/* ============================================================== */}
        <div className="mt-14 sm:mt-18 pt-8 sm:pt-10 border-t border-[#EDF3F9]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {SERVICE_HIGHLIGHTS.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.id} className="flex items-center gap-3.5 sm:gap-4 group">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF4FA] flex items-center justify-center flex-shrink-0 text-[#1880E6] group-hover:scale-105 group-hover:bg-[#DEEFFC] transition-all duration-200">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] sm:text-[15px] font-bold text-[#172337] tracking-tight leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[12px] sm:text-[13px] text-[#55657B] font-normal leading-tight mt-0.5">
                      {item.subtitle}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTASection;
