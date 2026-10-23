"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "@/components/Icons";

export interface LaptopCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  href: string;
}

export const LAPTOP_CATEGORIES: LaptopCategoryItem[] = [
  {
    id: "01",
    title: "MacBooks",
    description: "MacBook Air and MacBook Pro models.",
    image: "/images/section02-thumb-macbooks.png",
    slug: "macbooks",
    href: "/sell?device=laptop&category=macbooks",
  },
  {
    id: "02",
    title: "Gaming Laptops",
    description: "High-performance systems for gaming and creative work.",
    image: "/images/section02-thumb-gaming.png",
    slug: "gaming",
    href: "/sell?device=laptop&category=gaming",
  },
  {
    id: "03",
    title: "Business Laptops",
    description: "Professional notebooks and work-ready machines.",
    image: "/images/section02-thumb-business.png",
    slug: "business",
    href: "/sell?device=laptop&category=business",
  },
  {
    id: "04",
    title: "Student Laptops",
    description: "Everyday laptops used for learning and essentials.",
    image: "/images/section02-thumb-student.png",
    slug: "student",
    href: "/sell?device=laptop&category=student",
  },
  {
    id: "05",
    title: "Ultrabooks",
    description: "Thin, lightweight and premium portable devices.",
    image: "/images/section02-thumb-ultrabooks.png",
    slug: "ultrabooks",
    href: "/sell?device=laptop&category=ultrabooks",
  },
  {
    id: "06",
    title: "Used & Damaged Laptops",
    description: "Share the condition so our team can review eligibility.",
    image: "/images/section02-thumb-damaged.png",
    slug: "used-damaged",
    href: "/sell?device=laptop&category=used-damaged",
  },
];

export function LaptopsWeConsiderSection() {
  return (
    <section
      id="categories"
      aria-labelledby="laptops-we-consider-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 xl:gap-16 items-start">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: ~46% on desktop */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-start text-left">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                WHAT WE BUY / SECTION 02
              </span>
            </div>

            {/* Main Section Heading: Laptops we consider. */}
            <h2
              id="laptops-we-consider-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.04] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.4vw, 4.85rem)",
              }}
            >
              <span className="block text-[#172337] sm:whitespace-nowrap">
                Laptops
              </span>
              <span className="block text-[#058EFE] sm:whitespace-nowrap">
                we consider.
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] max-w-[500px] mb-6 sm:mb-7 font-normal">
              From everyday notebooks to serious performance machines. Explore the kinds of laptops you can enquire about selling across Hyderabad.
            </p>

            {/* Primary CTA: Sell Your Laptop */}
            <div className="flex items-center mb-5 sm:mb-6">
              <Link
                href="/sell?device=laptop"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Sell Your Laptop</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Supporting Microcopy */}
            <div className="flex items-center gap-2.5 mb-8 sm:mb-10 lg:mb-12">
              <span
                className="w-5 h-[1.5px] bg-[#058EFE] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.12em] text-[#55657B] uppercase font-sans">
                EVERY DEVICE REVIEWED INDIVIDUALLY
              </span>
            </div>

            {/* Left-Side Realistic Laptop Composition */}
            <div className="relative w-full max-w-[485px] group">
              {/* Soft Ice Blue ambient background depth */}
              <div
                className="absolute w-[360px] h-[280px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-4 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/section02-laptops-hero.png"
                  alt="Modern laptops Laptop Becho considers buying across Hyderabad"
                  width={485}
                  height={285}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 485px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: ~54% on desktop - The Laptop Directory */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-start">
            {/* Directory Header */}
            <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-[#E3EDF7]">
              {/* Left Title */}
              <div className="flex items-center gap-2.5">
                <span
                  className="w-6 h-[2px] bg-[#058EFE] rounded-full inline-block shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-[12px] sm:text-[13px] md:text-[13.5px] font-bold tracking-[0.12em] text-[#172337] uppercase font-sans">
                  THE LAPTOP DIRECTORY
                </h3>
              </div>

              {/* Right Count Badge */}
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#E3EDF7] text-[#058EFE] text-[11px] sm:text-[11.5px] font-bold tracking-wide uppercase font-sans">
                06 CATEGORIES
              </span>
            </div>

            {/* Stacked Directory Rows */}
            <div className="w-full flex flex-col">
              {LAPTOP_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="group flex items-center justify-between py-4 sm:py-5 border-b border-[#E3EDF7] hover:bg-[#F8FAFD]/80 active:bg-[#F1F6FB] transition-all duration-200 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#058EFE]/20"
                  aria-label={`${category.title} - ${category.description}`}
                >
                  {/* Left: Row Number + Thumbnail + Title/Description */}
                  <div className="flex items-center gap-3.5 sm:gap-5 md:gap-6 flex-1 min-w-0 pr-2 sm:pr-4">
                    {/* Two-digit number */}
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] font-bold text-[#058EFE] w-6 sm:w-7 shrink-0 select-none font-sans">
                      {category.id}
                    </span>

                    {/* Thumbnail Image */}
                    <div className="w-[72px] sm:w-[90px] md:w-[105px] h-[48px] sm:h-[58px] md:h-[66px] shrink-0 relative flex items-center justify-center bg-white rounded-md overflow-hidden">
                      <Image
                        src={category.image}
                        alt={`${category.title} Laptop Becho considers buying`}
                        width={115}
                        height={74}
                        unoptimized
                        className="w-full h-full object-contain select-none transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Subtle vertical separator on larger screens */}
                    <div
                      className="hidden sm:block w-[1px] h-9 bg-[#E3EDF7] shrink-0"
                      aria-hidden="true"
                    />

                    {/* Category Title & Supporting Description */}
                    <div className="flex flex-col min-w-0 text-left">
                      <h4 className="text-[16.5px] sm:text-[18.5px] md:text-[20px] font-bold text-[#172337] tracking-tight group-hover:text-[#058EFE] transition-colors duration-200 truncate sm:whitespace-normal">
                        {category.title}
                      </h4>
                      <p className="text-[#55657B] text-[13px] sm:text-[14px] md:text-[14.5px] leading-relaxed mt-0.5 line-clamp-2 sm:line-clamp-none font-normal">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: Circular Arrow Action */}
                  <div className="shrink-0 flex items-center justify-center pl-2">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#058EFE]/40 group-hover:border-[#058EFE] group-hover:bg-[#058EFE] flex items-center justify-center text-[#058EFE] group-hover:text-white transition-all duration-200 shadow-2xs">
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
