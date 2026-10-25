"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import {
  MANUFACTURER_DIRECTORY,
  ManufacturerItem,
} from "@/data/brandsData";
import { useInView, useReducedMotion, MOTION_TOKENS } from "@/lib/motion";

// Backward-compatible type export
export type BrandDirectoryItem = ManufacturerItem;
export const DEFAULT_BRANDS = MANUFACTURER_DIRECTORY;

interface ChooseYourBrandSectionProps {
  brands?: ManufacturerItem[];
  onSelectBrand?: (brandId: string) => void;
}

export function ChooseYourBrandSection({
  brands = MANUFACTURER_DIRECTORY,
}: ChooseYourBrandSectionProps) {
  const [gridRef, inView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="choose-your-brand"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-white overflow-hidden"
      aria-label="Choose Your Laptop Brand"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* SECTION HEADER: Display H2, Supporting Copy                    */}
        {/* ============================================================== */}
        <div className="max-w-3xl mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-[38px] sm:text-[50px] md:text-[58px] lg:text-[64px] font-[900] tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">
            <span className="block text-[#172337]">Find your laptop brand</span>
            <span className="block text-[#42A0E7]">and get your quote.</span>
          </h2>

          <p className="text-[#55657B] text-[15.5px] sm:text-[16.5px] leading-[1.62] max-w-2xl font-normal">
            Select your laptop brand to start the selling process. Each brand has a dedicated page
            with valuation information, popular models and a quick quotation flow.
          </p>
        </div>

        {/* ============================================================== */}
        {/* BRAND DIRECTORY GRID (Staggered Entrance Reveal)               */}
        {/* ============================================================== */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4"
        >
          {brands.map((brand, idx) => {
            const staggerDelay = idx * 45; // 45ms increment keeps entire reveal well under 500ms

            return (
              <Link
                key={brand.id}
                href={brand.route}
                className="group relative flex flex-col justify-between p-3.5 sm:p-5 rounded-2xl bg-white border border-[#DFEBF6] hover:border-[#2D92E2]/60 hover:bg-[#F9FBFE] transition-all duration-240 hover:-translate-y-1 hover:shadow-xs min-h-[148px] sm:min-h-[168px] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D92E2] focus-visible:ring-offset-2 cursor-pointer active:scale-[0.985]"
                aria-label={`View ${brand.name} laptop valuation and get an offer`}
                style={
                  prefersReduced
                    ? {}
                    : {
                        opacity: inView ? 1 : 0,
                        transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
                        transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${staggerDelay}ms, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${staggerDelay}ms, border-color 200ms, background-color 200ms, box-shadow 200ms`,
                      }
                }
              >
                {/* Top row: Brand Logo + Interactive circular Arrow badge */}
                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                  {/* Brand Logo Container with Optical Alignment (48-56px height) */}
                  <div className="h-12 sm:h-14 w-full flex items-center justify-start">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      width={brand.width}
                      height={brand.height}
                      style={{
                        height: `${brand.cardHeight}px`,
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      unoptimized
                      priority={false}
                      className={`${brand.cardLogoClass} object-contain select-none transition-transform duration-220 group-hover:scale-[1.03]`}
                    />
                  </div>

                  {/* Soft circular Ice Blue arrow visual indicator */}
                  <div
                    className="w-8 h-8 rounded-full bg-[#EBF4FA] group-hover:bg-[#2D92E2] flex items-center justify-center text-[#2D92E2] group-hover:text-white transition-all duration-220 shrink-0"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4 transition-transform duration-220 group-hover:translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom text: Brand Name + Model Subtitle */}
                <div className="flex flex-col mt-auto">
                  <h3 className="text-[16px] sm:text-[17px] font-bold text-[#172337] tracking-tight leading-snug mb-0.5 group-hover:text-[#2D92E2] transition-colors duration-200">
                    {brand.name}
                  </h3>
                  <p className="text-[12px] sm:text-[12.5px] text-[#64748B] font-medium leading-tight">
                    {brand.sublabel}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* INFORMATIONAL "AND MORE +" STATIC PILL                         */}
        {/* ============================================================== */}
        <div className="w-full flex justify-center mt-6 sm:mt-7 mb-12 sm:mb-14">
          <div
            role="status"
            aria-label="And More +"
            className="inline-flex items-center gap-1.5 px-4.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#F6FAFD] border border-[#DFEBF6] text-[#172337] text-[13px] sm:text-[13.5px] font-semibold tracking-[-0.01em] select-none cursor-default shadow-2xs pointer-events-none"
          >
            <span>And More</span>
            <span className="text-[#42A0E7] font-bold">+</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChooseYourBrandSection;
