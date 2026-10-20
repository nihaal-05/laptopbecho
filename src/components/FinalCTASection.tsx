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
  return (
    <section
      id="final-cta"
      aria-label="Section 08 - Your Next Move"
      className="w-full bg-white relative pt-16 sm:pt-20 md:pt-24 pb-14 sm:pb-18 overflow-hidden select-text"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        {/* ============================================================== */}
        {/* TOP ROW: Two-column layout (Headline + Laptops composition)    */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Eyebrow, Main Headline, Paragraph, Actions */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center">
            {/* Eyebrow with Sky Blue horizontal line */}
            <div className="inline-flex items-center gap-3 mb-5 sm:mb-6">
              <span
                className="w-7 sm:w-8 h-[2.5px] bg-[#42A0E7] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.2em] text-[#172337] uppercase select-none">
                08 / YOUR NEXT MOVE
              </span>
            </div>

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
                onClick={(e) => {
                  if (onOpenQuote) {
                    e.preventDefault();
                    onOpenQuote();
                  }
                }}
                className="group relative inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#A0CBEB] text-[#172337] text-[15.5px] sm:text-[16px] font-bold tracking-tight shadow-sm hover:bg-[#8ec2ea] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A0CBEB]/60"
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
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#172337] group-hover:text-[#1880E6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Realistic Laptop Composition */}
          <div className="lg:col-span-5 xl:col-span-5 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] lg:max-w-none flex items-center justify-center">
              {/* Product Photograph Container */}
              <div className="relative w-full aspect-[420/285] max-w-[520px]">
                <Image
                  src="/images/section08-laptop-clean.png"
                  alt="Laptop Becho - Premium trade-in inspection for used laptops and computers in Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-contain object-center select-none pointer-events-none"
                  priority
                  unoptimized
                />
              </div>

              {/* Right Vertical Tagline (SELL / REUSE / UPGRADE) */}
              <div
                className="hidden xl:flex absolute -right-2 top-1/2 -translate-y-1/2 items-center gap-3 pl-4 border-l border-[#DCE7F2] select-none"
                aria-hidden="true"
              >
                <div className="flex flex-col space-y-2.5 text-[10.5px] tracking-[0.24em] font-bold text-[#8FA3B7] uppercase leading-none">
                  <span>SELL</span>
                  <span>REUSE</span>
                  <span>UPGRADE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM ROW: CTA Supporting Service Strip                       */}
        {/* ============================================================== */}
        <div className="mt-14 sm:mt-18 pt-8 sm:pt-10 border-t border-[#EDF3F9]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-center">
            {SERVICE_HIGHLIGHTS.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between sm:justify-start gap-4 relative group"
                >
                  <div className="flex items-center gap-3.5">
                    {/* Circle Icon Badge */}
                    <div className="w-11 h-11 rounded-full bg-[#EBF4FA] text-[#1880E6] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#E1EFF9] transition-all duration-200">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {/* Text Block */}
                    <div className="flex flex-col">
                      <span className="text-[14.5px] sm:text-[15px] font-bold text-[#172337] leading-tight tracking-tight">
                        {item.title}
                      </span>
                      <span className="text-[12.5px] sm:text-[13px] text-[#64748B] leading-snug mt-0.5">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Vertical Hairline Separator (visible on desktop between items) */}
                  {index < SERVICE_HIGHLIGHTS.length - 1 && (
                    <span
                      className="hidden lg:block absolute right-2 top-1/2 -translate-y-1/2 w-px h-8 bg-[#E2EDF7]"
                      aria-hidden="true"
                    />
                  )}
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
