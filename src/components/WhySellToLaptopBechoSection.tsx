"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  RupeeIcon,
  ClockIcon,
  TruckIcon,
  UsersIcon,
  MapPin,
  HeadsetIcon,
  LockIcon,
} from "@/components/Icons";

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
  onOpenQuote?: () => void;
  privacyNote?: string;
  benefits?: BenefitItem[];
  trustItems?: TrustItem[];
}

const DEFAULT_BENEFITS: BenefitItem[] = [
  {
    id: "transparent-process",
    title: "Transparent Process",
    description: "Clear evaluation with no hidden charges.",
    icon: ShieldCheck,
  },
  {
    id: "fair-market-value",
    title: "Fair Market Value",
    description: "Based on real market demand and device condition.",
    icon: RupeeIcon,
  },
  {
    id: "quick-easy",
    title: "Quick & Easy",
    description: "Simple steps, minimal documentation.",
    icon: ClockIcon,
  },
  {
    id: "safe-secure",
    title: "Safe & Secure",
    description: "Hassle-free handover with secure payment.",
    icon: TruckIcon,
  },
];

const DEFAULT_TRUST_ITEMS: TrustItem[] = [
  {
    id: "happy-customers",
    title: "1000+",
    subtitle: "Happy Customers",
    icon: UsersIcon,
  },
  {
    id: "average-rating",
    title: "4.8★",
    subtitle: "Average Rating",
    icon: ShieldCheck,
  },
  {
    id: "location",
    title: "Hyderabad",
    subtitle: "Local & Trusted",
    icon: MapPin,
  },
  {
    id: "support",
    title: "Dedicated Support",
    subtitle: "Here to Help",
    icon: HeadsetIcon,
  },
];

export function WhySellToLaptopBechoSection({
  onOpenQuote,
  privacyNote = "Your data is safe with us.",
  benefits = DEFAULT_BENEFITS,
  trustItems = DEFAULT_TRUST_ITEMS,
}: WhySellToLaptopBechoSectionProps) {
  // Trust statistics count-up state
  const [customerDisplay, setCustomerDisplay] = useState("0");
  const [ratingDisplay, setRatingDisplay] = useState("0.0★");
  const trustStripRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    // Respect user's preference for reduced motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setCustomerDisplay("1000+");
      setRatingDisplay("4.8★");
      hasAnimatedRef.current = true;
      return;
    }

    if (hasAnimatedRef.current) return;

    const el = trustStripRef.current;
    if (!el) return;

    // Cubic ease-out: 1 - Math.pow(1 - progress, 3)
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const startCountAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();
      const customerDuration = 1800; // 1.8 seconds
      const ratingDuration = 1500;   // 1.5 seconds
      const totalDuration = Math.max(customerDuration, ratingDuration);

      const step = (now: number) => {
        const elapsed = now - startTime;

        // Animate Happy Customers: 0 -> 1000+
        if (elapsed < customerDuration) {
          const progress = elapsed / customerDuration;
          const eased = easeOutCubic(progress);
          const currentCount = Math.round(eased * 1000);
          setCustomerDisplay(`${currentCount}`);
        } else {
          setCustomerDisplay("1000+");
        }

        // Animate Average Rating: 0.0★ -> 4.8★
        if (elapsed < ratingDuration) {
          const progress = elapsed / ratingDuration;
          const eased = easeOutCubic(progress);
          const currentRating = (eased * 4.8).toFixed(1);
          setRatingDisplay(`${currentRating}★`);
        } else {
          setRatingDisplay("4.8★");
        }

        if (elapsed < totalDuration) {
          rafIdRef.current = requestAnimationFrame(step);
        } else {
          setCustomerDisplay("1000+");
          setRatingDisplay("4.8★");
        }
      };

      rafIdRef.current = requestAnimationFrame(step);
    };

    // Trigger when ~30% of the trust statistics section is visible
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry && entry.isIntersecting) {
          startCountAnimation();
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);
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
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3.5 sm:mb-4">
              <span
                className="w-7 sm:w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.16em] text-[#172337]/90 uppercase font-sans">
                WHY SELL TO LAPTOP BECHO
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-[40px] sm:text-[52px] md:text-[62px] lg:text-[66px] xl:text-[72px] font-[900] tracking-[-0.04em] leading-[1.04] mb-4 sm:mb-5">
              <span className="block text-[#172337]">A better way</span>
              <span className="block text-[#42A0E7]">to sell your tech.</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#55657B] text-[15.5px] sm:text-[16.5px] leading-[1.62] max-w-xl font-normal mb-8 sm:mb-10">
              We make the entire process simple, transparent and reliable
              <br className="hidden sm:inline" /> so you get a fair value without any hassle.
            </p>

            {/* ---------------------------------------------------------- */}
            {/* 2x2 CORE BENEFITS GRID (Fine dividers, not heavy cards)    */}
            {/* ---------------------------------------------------------- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 mb-8 sm:mb-10">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                const isFirstCol = index % 2 === 0;
                const isFirstRow = index < 2;

                return (
                  <div
                    key={benefit.id}
                    className={`flex items-start gap-4 py-5 sm:py-6 ${
                      isFirstCol ? "sm:pr-8 sm:border-r border-[#E2EDF7]" : "sm:pl-8"
                    } ${
                      isFirstRow ? "border-b border-[#E2EDF7]" : ""
                    } ${
                      // On single column mobile, add bottom border to all except last
                      index < benefits.length - 1 ? "max-sm:border-b max-sm:border-[#E2EDF7]" : ""
                    }`}
                  >
                    {/* Soft circular Ice Blue icon container */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#E8F3FA] flex items-center justify-center flex-shrink-0 text-[#42A0E7] shadow-xs transition-colors duration-200">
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
            {/* PRIMARY CALL-TO-ACTION & PRIVACY NOTE                      */}
            {/* ---------------------------------------------------------- */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={onOpenQuote}
                className="group inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[16px] font-bold hover:bg-[#1E2E48] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172337]"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="flex items-center gap-2 text-[13.5px] sm:text-[14px] text-[#55657B] font-medium">
                <LockIcon className="w-4 h-4 text-[#172337]" />
                <span>{privacyNote}</span>
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* RIGHT COLUMN: Realistic Dell Laptop Photography              */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end self-end">
            <div className="relative w-full max-w-[560px] lg:max-w-[600px]">
              <Image
                src="/images/section04-laptop.png"
                alt="Laptop Becho premium device evaluation on concrete stone plinth"
                width={504}
                height={472}
                priority
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOWER AREA: Full-Width 4-Column Trust Information Strip       */}
        {/* ============================================================== */}
        <div
          ref={trustStripRef}
          className="w-full bg-white rounded-2xl sm:rounded-3xl border border-[#DFEBF6] py-6 sm:py-7 px-4 sm:px-8 shadow-xs"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-[#E2EDF7]">
            {trustItems.map((item) => {
              const IconComp = item.icon;
              const isCustomerStat = item.id === "happy-customers";
              const isRatingStat = item.id === "average-rating";
              const isAnimated = isCustomerStat || isRatingStat;

              const displayValue = isCustomerStat
                ? customerDisplay
                : isRatingStat
                ? ratingDisplay
                : item.title;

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
                    <span className="text-[17px] sm:text-[20px] font-black tracking-tight text-[#172337] leading-none mb-1 tabular-nums inline-block">
                      <span aria-hidden={isAnimated ? "true" : undefined}>
                        {displayValue}
                      </span>
                      {isAnimated && (
                        <span className="sr-only">{item.title}</span>
                      )}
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
