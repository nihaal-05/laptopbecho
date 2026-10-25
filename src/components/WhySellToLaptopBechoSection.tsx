"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  RupeeIcon,
  ClockIcon,
  TruckIcon,
  UsersIcon,
  MapPin,
  HeadsetIcon,
} from "@/components/Icons";
import { useInView, useReducedMotion, MOTION_TOKENS } from "@/lib/motion";

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface TrustItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface WhySellToLaptopBechoSectionProps {
  benefits?: BenefitItem[];
  trustItems?: TrustItem[];
}

const DEFAULT_BENEFITS: BenefitItem[] = [
  {
    id: "transparent-process",
    title: "Clear Evaluation",
    description: "Quotes calculated from your device's actual specifications and condition.",
    icon: ShieldCheck,
  },
  {
    id: "fair-market-value",
    title: "Market-Based Value",
    description: "Pricing aligned with current hardware demand in Hyderabad.",
    icon: RupeeIcon,
  },
  {
    id: "straightforward-process",
    title: "Straightforward Steps",
    description: "Quick 4-step quotation form with no unnecessary paperwork.",
    icon: ClockIcon,
  },
  {
    id: "doorstep-collection",
    title: "Doorstep Collection",
    description: "Direct device pickup and verified payment across Hyderabad.",
    icon: TruckIcon,
  },
];

const DEFAULT_TRUST_ITEMS: TrustItem[] = [
  {
    id: "device-coverage",
    title: "All Major Brands",
    subtitle: "Laptops, Desktops & Parts",
    icon: UsersIcon,
  },
  {
    id: "valuation-transparency",
    title: "Direct Evaluation",
    subtitle: "Clear & Fair Assessments",
    icon: ShieldCheck,
  },
  {
    id: "location",
    title: "Hyderabad",
    subtitle: "All Localities Served",
    icon: MapPin,
  },
  {
    id: "support",
    title: "Dedicated Support",
    subtitle: "Personal Desk Assistance",
    icon: HeadsetIcon,
  },
];

export function WhySellToLaptopBechoSection({
  benefits = DEFAULT_BENEFITS,
  trustItems = DEFAULT_TRUST_ITEMS,
}: WhySellToLaptopBechoSectionProps) {
  const [benefitsRef, benefitsInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [trustRef, trustInView] = useInView<HTMLDivElement>({ threshold: 0.15 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-sell-to-laptop-becho"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-white overflow-hidden"
      aria-label="Why Sell to Laptop Becho"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* UPPER AREA: Two-Column Layout (Content Left, Laptop Right)     */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-8 sm:mb-10 lg:mb-8">
          {/* ------------------------------------------------------------ */}
          {/* LEFT COLUMN: Eyebrow, Heading, Copy, 2x2 Benefits, CTA       */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-7 flex flex-col justify-center pb-2">
            {/* Main Headline */}
            <h2 className="text-[40px] sm:text-[52px] md:text-[62px] lg:text-[66px] xl:text-[72px] font-[900] tracking-[-0.04em] leading-[1.04] mb-4 sm:mb-5">
              <span className="block text-[#172337]">A better way</span>
              <span className="block text-[#42A0E7]">to sell your tech.</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15.5px] sm:text-[16.5px] leading-[1.62] max-w-xl font-normal mb-8 sm:mb-10">
              As trusted <strong className="font-semibold text-[#172337]">old laptop buyers in Hyderabad</strong>, we evaluate your hardware specifications and physical condition to provide a fair, honest offer with zero trade-in pressure.
            </p>

            {/* ---------------------------------------------------------- */}
            {/* 2x2 CORE BENEFITS GRID (Staggered Scroll Entrance)         */}
            {/* ---------------------------------------------------------- */}
            <div
              ref={benefitsRef}
              className="grid grid-cols-1 sm:grid-cols-2 mb-8 sm:mb-10"
            >
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                const isFirstCol = index % 2 === 0;
                const isFirstRow = index < 2;
                const delay = index * 60;

                return (
                  <div
                    key={benefit.id}
                    className={`flex items-start gap-4 py-5 sm:py-6 transition-all duration-300 ${
                      isFirstCol ? "sm:pr-8 sm:border-r border-[#E2EDF7]" : "sm:pl-8"
                    } ${
                      isFirstRow ? "border-b border-[#E2EDF7]" : ""
                    } ${
                      index < benefits.length - 1 ? "max-sm:border-b max-sm:border-[#E2EDF7]" : ""
                    }`}
                    style={
                      prefersReduced
                        ? {}
                        : {
                            opacity: benefitsInView ? 1 : 0,
                            transform: benefitsInView ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
                            transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${delay}ms, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${delay}ms`,
                          }
                    }
                  >
                    {/* Soft circular Ice Blue icon container */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#E8F3FA] flex items-center justify-center flex-shrink-0 text-[#42A0E7] shadow-xs group-hover:scale-105 transition-transform duration-200">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col">
                      <h3 className="text-[16px] sm:text-[17px] font-bold text-[#172337] tracking-tight mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-[13.5px] sm:text-[14px] text-[#55657B] leading-[1.5]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ---------------------------------------------------------- */}
            {/* PRIMARY CALL-TO-ACTION                                     */}
            {/* ---------------------------------------------------------- */}
            <div className="flex items-center pt-2">
              <Link
                href="/sell"
                className="group inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[16px] font-bold hover:bg-[#1E2E48] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172337]"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* RIGHT COLUMN: Realistic Dell Laptop Photography              */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end self-end">
            <div className="relative w-full max-w-[560px] lg:max-w-[600px] group">
              <Image
                src="/images/section04-laptop.png"
                alt="Laptop Becho premium device evaluation on concrete stone plinth"
                width={504}
                height={472}
                priority
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-sm transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOWER AREA: Full-Width 4-Column Trust Information Strip       */}
        {/* ============================================================== */}
        <div
          ref={trustRef}
          className="w-full bg-white rounded-2xl sm:rounded-3xl border border-[#DFEBF6] py-6 sm:py-7 px-4 sm:px-8 shadow-xs"
          style={
            prefersReduced
              ? {}
              : {
                  opacity: trustInView ? 1 : 0,
                  transform: trustInView ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
                  transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease}, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease}`,
                }
          }
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-[#E2EDF7]">
            {trustItems.map((item) => {
              const IconComp = item.icon;

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 sm:gap-4 lg:px-6 first:lg:pl-2 last:lg:pr-2"
                >
                  {/* Soft circular Ice Blue icon container */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#E8F3FA] flex items-center justify-center flex-shrink-0 text-[#42A0E7] shadow-xs">
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Stat & Label */}
                  <div className="flex flex-col">
                    <span className="text-[17px] sm:text-[19px] font-black tracking-tight text-[#172337] leading-none mb-1 inline-block">
                      {item.title}
                    </span>
                    <span className="text-[12px] sm:text-[13px] text-[#64748B] font-medium leading-tight">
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

export default WhySellToLaptopBechoSection;
