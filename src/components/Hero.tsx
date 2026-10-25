"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "./Icons";
import { useReducedMotion } from "@/lib/motion";

interface HeroProps {
  onOpenQuote?: () => void;
  onOpenHowItWorks?: () => void;
}

export function Hero({ onOpenQuote, onOpenHowItWorks }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  // Subtle pointer micro-depth for desktop hardware image (capped at max 4px, disabled on touch/reduced-motion)
  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const { innerWidth, innerHeight } = window;
        // Range: -3.5px to +3.5px
        const x = ((e.clientX / innerWidth) - 0.5) * 7;
        const y = ((e.clientY / innerHeight) - 0.5) * 7;
        setMouseOffset({ x, y });
        rafId = null;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <section
      ref={heroRef}
      className="w-full relative overflow-hidden pt-4 sm:pt-6 md:pt-8 lg:pt-6 pb-6 sm:pb-8 lg:pb-8 min-h-[500px] lg:min-h-[580px] xl:min-h-[620px] 2xl:min-h-[660px] flex flex-col justify-center bg-gradient-to-b from-[#E7F2FA] via-[#F0F6FC] to-[#F8FAFD]"
    >
      {/* ============================================================== */}
      {/* LAYER 01: Dedicated Desktop Hardware Visual Layer (~55-58%)     */}
      {/* ============================================================== */}
      <div
        className="hidden lg:flex absolute right-0 top-0 bottom-0 w-[58vw] max-w-[880px] xl:w-[62vw] xl:max-w-[980px] 2xl:max-w-[1100px] items-center justify-end pointer-events-none select-none z-0 pr-4 sm:pr-6 md:pr-8 lg:pr-8 xl:pr-10 2xl:pr-14"
        aria-hidden="true"
      >
        <div
          className="relative w-full aspect-[615/278] flex items-center justify-end -translate-y-2 xl:-translate-y-3.5 transition-transform duration-300 ease-out will-change-transform animate-fade-in-delay-2"
          style={
            prefersReduced
              ? {}
              : {
                  transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                }
          }
        >
          <Image
            src="/images/hero-hardware-composition.png"
            alt="Laptop Becho - Sell Used Laptops, Desktops, RAM, SSD, and HDD in Hyderabad"
            fill
            priority
            quality={100}
            sizes="(max-width: 1280px) 58vw, (max-width: 1536px) 62vw, 1020px"
            className="object-contain object-right"
            unoptimized
          />
        </div>
      </div>

      {/* ============================================================== */}
      {/* LAYER 02: HTML Hero Editorial Content & Interactive CTAs       */}
      {/* ============================================================== */}
      <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          {/* Left Hero Content: Shifted ~28px left on desktop, perfectly left-aligned */}
          <div className="w-full lg:max-w-[490px] xl:max-w-[530px] 2xl:max-w-[580px] flex flex-col justify-center py-2 sm:py-4 lg:-translate-x-[28px]">
            {/* Main Display Headline: Choreographed reveal */}
            <h1 className="text-[32px] min-[360px]:text-[38px] sm:text-[44px] md:text-[50px] lg:text-[60px] xl:text-[68px] 2xl:text-[76px] font-[900] tracking-[-0.04em] leading-[1.04] mb-4 sm:mb-6">
              <span className="block text-[#172337] sm:whitespace-nowrap animate-fade-in">
                Purana laptop?
              </span>
              <span className="block text-[#42A0E7] sm:whitespace-nowrap animate-fade-in-delay-1">
                Becho smart.
              </span>
            </h1>

            {/* Supporting Paragraph: ~1px larger on desktop for enhanced readability */}
            <p className="max-w-[480px] mb-6 sm:mb-8 text-[#55657B] text-[14.5px] sm:text-[15px] md:text-[16px] lg:text-[17px] leading-[1.62] font-normal animate-fade-in-delay-2">
              Looking to <strong className="font-semibold text-[#172337]">sell your old laptop in Hyderabad</strong>? Laptop Becho handles enquiries for <strong className="font-semibold text-[#172337]">used laptops, desktops and computer components</strong> with transparent offers based on condition.
            </p>

            {/* CTA Action Row: Group reveal with responsive stacking on narrow phones */}
            <div className="flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-3.5 sm:gap-5 animate-fade-in-delay-3">
              {/* Primary Pill Button */}
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:bg-[#233550] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0" />
              </Link>

              {/* Secondary Action: How It Works */}
              <button
                type="button"
                onClick={onOpenHowItWorks}
                className="group inline-flex items-center justify-center min-[420px]:justify-start gap-2.5 sm:gap-3 text-[#172337] hover:text-[#42A0E7] transition-colors duration-200 cursor-pointer py-2 min-[420px]:py-1.5 focus:outline-none active:scale-[0.98]"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#E5F1FA] border border-[#D5E6F5] flex items-center justify-center text-[#172337] group-hover:bg-[#D7E9F6] group-hover:scale-105 active:scale-95 transition-all duration-200 shadow-xs">
                  <Play className="w-3.5 h-3.5 fill-[#172337] text-[#172337] ml-0.5" />
                </div>
                <span className="text-[14px] sm:text-[15px] font-semibold tracking-tight">
                  How it works
                </span>
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Product Area (< 1024px) */}
          <div className="lg:hidden relative w-full mt-6 sm:mt-8 max-w-[560px] sm:max-w-[620px] mx-auto pointer-events-none select-none px-2 animate-fade-in-delay-2">
            <div className="relative w-full aspect-[615/278] flex items-center justify-center">
              <Image
                src="/images/hero-hardware-composition.png"
                alt="Laptop Becho - Sell Used Laptops, Desktops, RAM, SSD, and HDD in Hyderabad"
                fill
                priority
                quality={100}
                sizes="(max-width: 640px) 96vw, (max-width: 1024px) 640px, 640px"
                className="object-contain object-center"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
