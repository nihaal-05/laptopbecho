"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./Icons";

interface SellingMadeSimpleSectionProps {
  onStartSelling?: (stepId?: string) => void;
}

interface StepItem {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
}

export function SellingMadeSimpleSection({ onStartSelling }: SellingMadeSimpleSectionProps) {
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
    },
    {
      number: "02",
      title: "Share the details",
      description: "Tell us the model, specs, condition and photos.",
      imageSrc: "/images/step-02-form.png",
      imageAlt: "Simple device details form on smartphone",
      width: 215,
      height: 165,
    },
    {
      number: "03",
      title: "Review your offer",
      description: "We assess your details and share an offer.",
      imageSrc: "/images/step-03-offer-clean.png",
      imageAlt: "Transparent, verified offer under review quotation card",
      width: 220,
      height: 165,
    },
    {
      number: "04",
      title: "Complete the sale",
      description: "Agree on the terms, then arrange handover and payment.",
      imageSrc: "/images/step-04-handover.png",
      imageAlt: "Safe laptop handover and spot payment",
      width: 225,
      height: 165,
    },
  ];

  return (
    <section
      id="selling-made-simple"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-[#F8FAFD] border-t border-[#EDF4FA] overflow-hidden"
      aria-label="Selling Made Simple - 4 Step Process"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* 1. TOP INTRODUCTION (Spacious Two-Column Layout)             */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 sm:mb-18 md:mb-20">
          {/* Left Column: Eyebrow & Display Heading */}
          <div className="lg:col-span-7 flex flex-col justify-end">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-7 sm:w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block" />
              <span className="text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.14em] text-[#172337]/90 uppercase font-sans">
                THE BECHO WAY / 01—04
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-[40px] sm:text-[52px] md:text-[62px] lg:text-[66px] font-[900] tracking-[-0.04em] leading-[1.04]">
              <span className="block text-[#172337]">Selling made</span>
              <span className="block text-[#42A0E7]">simple.</span>
            </h2>
          </div>

          {/* Right Column: Supporting editorial explanation */}
          <div className="lg:col-span-5 flex items-end pb-1 lg:pb-3">
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] max-w-[440px] font-normal">
              Selling your used laptop, desktop or parts should feel simple.
              Here&apos;s how Laptop Becho helps you get started.
            </p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. FOUR-STEP CONNECTED TIMELINE (Desktop & Tablet)            */}
        {/* ============================================================== */}
        <div className="hidden md:block relative mb-14 sm:mb-16">
          {/* Connecting Horizontal Line across the 4 steps */}
          <div
            className="absolute top-[39px] left-[12.5%] right-[12.5%] h-[1.5px] bg-[#BFDCF4]/80 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-4 lg:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(idx)}
                onMouseLeave={() => setActiveStep(null)}
                className="group flex flex-col items-center text-center cursor-pointer transition-all duration-200"
                onClick={() => onStartSelling?.(step.number)}
              >
                {/* Step Number Above Marker */}
                <span
                  className={`text-[14px] lg:text-[15px] font-bold tracking-tight mb-2.5 transition-colors duration-200 ${
                    activeStep === idx ? "text-[#172337]" : "text-[#42A0E7]"
                  }`}
                >
                  {step.number}
                </span>

                {/* Circular Timeline Marker Node */}
                <div className="relative flex items-center justify-center mb-6">
                  <div
                    className={`w-3.5 h-3.5 rounded-full bg-[#42A0E7] ring-4 transition-all duration-300 ${
                      activeStep === idx
                        ? "ring-[#BCE0F8] scale-125 bg-[#172337]"
                        : "ring-[#E3EDF7] group-hover:ring-[#BCE0F8]"
                    }`}
                  />
                </div>

                {/* Carefully composed product/process illustration */}
                <div className="relative w-full aspect-[4/3] max-w-[220px] mx-auto flex items-center justify-center mb-5 overflow-hidden">
                  <Image
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    width={step.width}
                    height={step.height}
                    className="max-h-[145px] w-auto object-contain transform group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                    unoptimized
                  />
                </div>

                {/* Bold Step Title */}
                <h3 className="text-[17px] lg:text-[18px] font-[800] text-[#172337] tracking-tight mb-1.5 group-hover:text-[#42A0E7] transition-colors duration-200">
                  {step.title}
                </h3>

                {/* Short Step Description */}
                <p className="text-[13px] lg:text-[14px] text-[#55657B] leading-[1.5] max-w-[210px] mx-auto font-normal">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. MOBILE VERTICAL TIMELINE (< 768px)                         */}
        {/* ============================================================== */}
        <div className="block md:hidden relative pl-6 mb-12">
          {/* Vertical Connecting Line */}
          <div
            className="absolute top-4 bottom-10 left-[11px] w-[1.5px] bg-[#BFDCF4]"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {steps.map((step) => (
              <div
                key={step.number}
                onClick={() => onStartSelling?.(step.number)}
                className="relative pl-7 flex flex-col cursor-pointer group"
              >
                {/* Marker Node along the vertical line */}
                <div className="absolute -left-[18px] top-1 flex items-center justify-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#42A0E7] ring-4 ring-[#E3EDF7] group-hover:ring-[#BCE0F8] group-hover:bg-[#172337] transition-all" />
                </div>

                {/* Step number badge */}
                <span className="text-xs font-bold tracking-wider text-[#42A0E7] uppercase mb-1">
                  STEP {step.number}
                </span>

                {/* Title */}
                <h3 className="text-[18px] font-[800] text-[#172337] tracking-tight mb-1 group-hover:text-[#42A0E7] transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[13.5px] text-[#55657B] leading-relaxed mb-4">
                  {step.description}
                </p>

                {/* Compact illustration */}
                <div className="w-full max-w-[200px] h-[130px] flex items-center justify-center bg-[#F2F7FC]/60 rounded-2xl p-2 border border-[#E3EDF7]">
                  <Image
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    width={step.width}
                    height={step.height}
                    className="max-h-[110px] w-auto object-contain"
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 4. CENTERED BOTTOM CTA                                        */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center text-center pt-4 sm:pt-6">
          <Link
            href="/sell"
            onClick={(e) => {
              if (onStartSelling) {
                e.preventDefault();
                onStartSelling("laptops");
              }
            }}
            className="group relative inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:bg-[#233550] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30"
          >
            <span>Start Selling</span>
            <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>

          {/* Understated bottom subline */}
          <p className="mt-3.5 text-[13px] sm:text-[14px] text-[#64748B] tracking-tight font-medium">
            A clear process. No unnecessary complications.
          </p>
        </div>
      </div>
    </section>
  );
}
