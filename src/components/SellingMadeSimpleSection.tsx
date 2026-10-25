"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./Icons";

interface StepItem {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  floatClass: string;
}

export function SellingMadeSimpleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps: StepItem[] = [
    {
      number: "01",
      title: "Choose your device",
      description: "Laptop, desktop, RAM, SSD or HDD.",
      imageSrc: "/images/step-01-devices.png",
      imageAlt: "Accepted devices: laptops, desktops, RAM, SSD and HDD",
      width: 220,
      height: 165,
      floatClass: "motion-float-step-1",
    },
    {
      number: "02",
      title: "Share the details",
      description: "Tell us the model, specs, condition and photos.",
      imageSrc: "/images/step-02-form.png",
      imageAlt: "Simple device details form on smartphone",
      width: 215,
      height: 165,
      floatClass: "motion-float-step-2",
    },
    {
      number: "03",
      title: "Review your offer",
      description: "We assess your details and share an offer.",
      imageSrc: "/images/step-03-offer-clean.png",
      imageAlt: "Transparent, verified offer under review quotation card",
      width: 220,
      height: 165,
      floatClass: "motion-float-step-3",
    },
    {
      number: "04",
      title: "Complete the sale",
      description: "Agree on the terms, then arrange handover and payment.",
      imageSrc: "/images/step-04-handover.png",
      imageAlt: "Safe laptop handover and direct verified payment",
      width: 225,
      height: 165,
      floatClass: "motion-float-step-4",
    },
  ];

  // IntersectionObserver to trigger timeline entrance when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const el = sectionRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  // Handle step selection (informational interaction only — NEVER navigates)
  const handleStepToggle = (index: number) => {
    setActiveStep((prev) => (prev === index ? null : index));
  };

  const handleStepKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleStepToggle(index);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="selling-made-simple"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-[#F8FAFD] border-t border-[#EDF4FA] overflow-hidden"
      aria-label="Selling Made Simple - 4 Step Process"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* 1. TOP INTRODUCTION (Spacious Two-Column Layout)               */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-18 md:mb-20">
          {/* Left Column: Display Heading */}
          <div className="lg:col-span-7 flex flex-col justify-end">
            <h2 className="text-[40px] sm:text-[52px] md:text-[62px] lg:text-[66px] font-[900] tracking-[-0.04em] leading-[1.04]">
              <span className="block text-[#172337]">Selling made</span>
              <span className="block text-[#42A0E7]">simple.</span>
            </h2>
          </div>

          {/* Right Column: Supporting editorial explanation */}
          <div className="lg:col-span-5 flex items-end pb-1 lg:pb-3">
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] max-w-[440px] font-normal">
              Selling your{" "}
              <strong className="font-semibold text-[#172337]">
                used laptop, desktop or computer parts
              </strong>{" "}
              in Hyderabad should feel simple. Here&apos;s how our{" "}
              <strong className="font-semibold text-[#172337]">
                four-step quotation process
              </strong>{" "}
              works.
            </p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. FOUR-STEP LIVING TIMELINE (Desktop & Tablet >= 768px)       */}
        {/* ============================================================== */}
        <div className="hidden md:block relative mb-14 sm:mb-16 select-none">
          {/* Base Horizontal Connecting Track */}
          <div
            className="absolute top-[39px] left-[12.5%] right-[12.5%] h-[2px] bg-[#D4E6F7] z-0"
            aria-hidden="true"
          >
            {/* Animated Draw Progress Line (Reveals left to right) */}
            <div
              className={`h-full bg-gradient-to-r from-[#42A0E7] via-[#2D92E2] to-[#42A0E7] origin-left transition-transform duration-[2400ms] ease-out ${
                hasEntered ? "scale-x-100" : "scale-x-0"
              }`}
            />

            {/* Ambient Energy Beam (Cycles continuously every 7.5s after entrance) */}
            {hasEntered && (
              <div
                className="motion-ambient-beam absolute top-[-1px] h-[4px] w-[18%] rounded-full bg-gradient-to-r from-transparent via-[#2D92E2] to-transparent blur-[1px] opacity-75 pointer-events-none"
                aria-hidden="true"
              />
            )}
          </div>

          {/* Four Process Steps Grid */}
          <div className="grid grid-cols-4 gap-4 lg:gap-6 relative z-10">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              // Staggered node illumination delays
              const nodeDelays = ["delay-[200ms]", "delay-[850ms]", "delay-[1550ms]", "delay-[2200ms]"];
              const nodeDelay = nodeDelays[idx];

              return (
                <div
                  key={step.number}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Step ${step.number}: ${step.title}. ${step.description}`}
                  onClick={() => handleStepToggle(idx)}
                  onKeyDown={(e) => handleStepKeyDown(e, idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  onMouseLeave={() => setActiveStep(null)}
                  className={`group flex flex-col items-center text-center p-3 rounded-2xl transition-all duration-300 outline-none cursor-default ${
                    isSelected ? "bg-white/80 shadow-xs ring-1 ring-[#D8E8F8]" : "hover:bg-white/40"
                  }`}
                  style={{
                    // Coordinated Entrance Reveal
                    opacity: hasEntered ? 1 : 0,
                    transform: hasEntered ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 140}ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 140}ms, background-color 250ms, box-shadow 250ms`,
                  }}
                >
                  {/* Step Number Above Marker */}
                  <span
                    className={`text-[14px] lg:text-[15px] font-bold tracking-tight mb-2.5 transition-all duration-200 ${
                      isSelected
                        ? "text-[#2D92E2] scale-110 -translate-y-0.5"
                        : "text-[#42A0E7] group-hover:text-[#2D92E2] group-hover:-translate-y-0.5"
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* Circular Timeline Marker Node */}
                  <div className="relative flex items-center justify-center mb-6">
                    {/* Pulsing Aura on Hover/Selection */}
                    <div
                      className={`absolute w-7 h-7 rounded-full bg-[#42A0E7]/25 transition-all duration-300 pointer-events-none ${
                        isSelected
                          ? "scale-125 opacity-100"
                          : "scale-75 opacity-0 group-hover:scale-110 group-hover:opacity-75"
                      }`}
                    />

                    {/* Sequential Node Activation Ring */}
                    <div
                      className={`w-4 h-4 rounded-full transition-all duration-500 flex items-center justify-center ${
                        hasEntered ? nodeDelay : ""
                      } ${
                        hasEntered
                          ? isSelected
                            ? "bg-[#2D92E2] ring-4 ring-[#A0CBEB] scale-115 shadow-sm"
                            : "bg-[#42A0E7] ring-4 ring-[#E3EDF7] group-hover:ring-[#A0CBEB] group-hover:scale-110"
                          : "bg-[#C4DCF2] ring-4 ring-[#EDF4FA] scale-90"
                      }`}
                    >
                      {/* Inner Micro Core */}
                      <div className="w-1.5 h-1.5 rounded-full bg-white opacity-90" />
                    </div>
                  </div>

                  {/* Zero-Gravity Floating Product Illustration */}
                  <div className="relative w-full aspect-[4/3] max-w-[220px] mx-auto flex items-center justify-center mb-5 overflow-visible">
                    <div
                      className={`relative w-full h-full flex items-center justify-center transition-transform duration-350 ease-out ${
                        hasEntered ? step.floatClass : ""
                      } ${
                        isSelected
                          ? "!translate-y-[-6px] scale-[1.03] filter drop-shadow-md"
                          : "group-hover:!translate-y-[-4px] group-hover:scale-[1.025]"
                      }`}
                    >
                      <Image
                        src={step.imageSrc}
                        alt={step.imageAlt}
                        width={step.width}
                        height={step.height}
                        className="max-h-[145px] w-auto object-contain pointer-events-none select-none transition-all duration-300"
                        unoptimized
                        priority={idx < 2}
                      />
                    </div>
                  </div>

                  {/* Step Title with Sensitive Hover Accent */}
                  <h3
                    className={`text-[17px] lg:text-[18px] font-[800] tracking-tight mb-1.5 transition-colors duration-200 ${
                      isSelected
                        ? "text-[#2D92E2]"
                        : "text-[#172337] group-hover:text-[#2D92E2]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Stable Step Description */}
                  <p className="text-[13px] lg:text-[14px] text-[#55657B] leading-[1.5] max-w-[210px] mx-auto font-normal">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. MOBILE LIVING VERTICAL TIMELINE (< 768px)                   */}
        {/* ============================================================== */}
        <div className="block md:hidden relative pl-6 mb-12 select-none">
          {/* Vertical Connecting Track */}
          <div
            className="absolute top-4 bottom-10 left-[11px] w-[2px] bg-[#D4E6F7]"
            aria-hidden="true"
          >
            {/* Animated Draw Progress Line (Top to Bottom) */}
            <div
              className={`w-full bg-gradient-to-b from-[#42A0E7] via-[#2D92E2] to-[#42A0E7] origin-top transition-transform duration-[2200ms] ease-out ${
                hasEntered ? "scale-y-100" : "scale-y-0"
              }`}
            />

            {/* Mobile Ambient Moving Energy Beam */}
            {hasEntered && (
              <div
                className="motion-ambient-beam-v absolute left-[-1px] w-[4px] h-[22%] rounded-full bg-gradient-to-b from-transparent via-[#2D92E2] to-transparent blur-[1px] opacity-75 pointer-events-none"
                aria-hidden="true"
              />
            )}
          </div>

          <div className="space-y-10">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              const nodeDelays = ["delay-[150ms]", "delay-[650ms]", "delay-[1150ms]", "delay-[1700ms]"];
              const nodeDelay = nodeDelays[idx];

              return (
                <div
                  key={step.number}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Step ${step.number}: ${step.title}. ${step.description}`}
                  onClick={() => handleStepToggle(idx)}
                  onKeyDown={(e) => handleStepKeyDown(e, idx)}
                  className={`relative pl-7 flex flex-col p-3 rounded-2xl transition-all duration-300 outline-none cursor-default active:scale-[0.99] ${
                    isSelected ? "bg-white/90 shadow-xs ring-1 ring-[#D8E8F8]" : "hover:bg-white/40"
                  }`}
                  style={{
                    opacity: hasEntered ? 1 : 0,
                    transform: hasEntered ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 550ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 120}ms, transform 550ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 120}ms`,
                  }}
                >
                  {/* Marker Node along the vertical line */}
                  <div className="absolute -left-[18px] top-4 flex items-center justify-center">
                    <div
                      className={`w-4 h-4 rounded-full transition-all duration-500 flex items-center justify-center ${
                        hasEntered ? nodeDelay : ""
                      } ${
                        hasEntered
                          ? isSelected
                            ? "bg-[#2D92E2] ring-4 ring-[#A0CBEB] scale-115 shadow-sm"
                            : "bg-[#42A0E7] ring-4 ring-[#E3EDF7]"
                          : "bg-[#C4DCF2] ring-4 ring-[#EDF4FA] scale-90"
                      }`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white opacity-90" />
                    </div>
                  </div>

                  {/* Step Number Tag */}
                  <span
                    className={`text-xs font-bold tracking-wider uppercase mb-1 transition-colors ${
                      isSelected ? "text-[#2D92E2]" : "text-[#42A0E7]"
                    }`}
                  >
                    STEP {step.number}
                  </span>

                  {/* Title */}
                  <h3
                    className={`text-[18px] font-[800] tracking-tight mb-1 transition-colors ${
                      isSelected ? "text-[#2D92E2]" : "text-[#172337]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[13.5px] text-[#55657B] leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Floating Compact Illustration Container */}
                  <div
                    className={`w-full max-w-[210px] h-[135px] flex items-center justify-center bg-[#F2F7FC]/70 rounded-2xl p-2 border border-[#E3EDF7] transition-all duration-300 ${
                      hasEntered ? step.floatClass : ""
                    } ${
                      isSelected
                        ? "border-[#A0CBEB] shadow-xs bg-white/80 scale-[1.02]"
                        : ""
                    }`}
                  >
                    <Image
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      width={step.width}
                      height={step.height}
                      className="max-h-[110px] w-auto object-contain pointer-events-none select-none"
                      unoptimized
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 4. CENTERED BOTTOM PRIMARY CTA (Unchanged Functional Link)     */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center text-center pt-4 sm:pt-6">
          <Link
            href="/sell"
            className="group relative inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:bg-[#233550] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
          >
            <span>Start Selling</span>
            <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0" />
          </Link>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 5. SCOPED HARDWARE-ACCELERATED MOTION KEYFRAMES                */}
      {/* ============================================================== */}
      <style jsx>{`
        /* Smooth, Organic Floating Animations with Desynchronized Phases */
        @keyframes floatStep1 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(1px, -4px, 0);
          }
        }

        @keyframes floatStep2 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-1.5px, -4.5px, 0);
          }
        }

        @keyframes floatStep3 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(1.2px, -3.8px, 0);
          }
        }

        @keyframes floatStep4 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-1.8px, -4.8px, 0);
          }
        }

        /* Ambient Energy Beam Traversing the Connecting Timeline */
        @keyframes ambientTimelineH {
          0% {
            left: 0%;
            opacity: 0;
          }
          10% {
            opacity: 0.85;
          }
          85% {
            opacity: 0.85;
          }
          95%, 100% {
            left: 82%;
            opacity: 0;
          }
        }

        @keyframes ambientTimelineV {
          0% {
            top: 0%;
            opacity: 0;
          }
          10% {
            opacity: 0.85;
          }
          85% {
            opacity: 0.85;
          }
          95%, 100% {
            top: 80%;
            opacity: 0;
          }
        }

        .motion-float-step-1 {
          animation: floatStep1 6.4s ease-in-out infinite;
          will-change: transform;
        }

        .motion-float-step-2 {
          animation: floatStep2 7.2s ease-in-out infinite;
          will-change: transform;
        }

        .motion-float-step-3 {
          animation: floatStep3 5.8s ease-in-out infinite;
          will-change: transform;
        }

        .motion-float-step-4 {
          animation: floatStep4 7.8s ease-in-out infinite;
          will-change: transform;
        }

        .motion-ambient-beam {
          animation: ambientTimelineH 7.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: 2.8s;
          will-change: left, opacity;
        }

        .motion-ambient-beam-v {
          animation: ambientTimelineV 6.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: 2.4s;
          will-change: top, opacity;
        }

        /* Strict Reduced Motion Preference */
        @media (prefers-reduced-motion: reduce) {
          .motion-float-step-1,
          .motion-float-step-2,
          .motion-float-step-3,
          .motion-float-step-4,
          .motion-ambient-beam,
          .motion-ambient-beam-v {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
