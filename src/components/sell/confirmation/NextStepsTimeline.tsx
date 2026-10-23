"use client";

import React from "react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function NextStepsTimeline() {
  const steps: StepItem[] = [
    {
      number: "1",
      title: "1. Review",
      description: "Our team will review your device details.",
      icon: (
        <svg
          className="w-5 h-5 text-[#1880E6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      ),
    },
    {
      number: "2",
      title: "2. We'll Contact You",
      description: "We'll reach out on your preferred method.",
      icon: (
        <svg
          className="w-5 h-5 text-[#1880E6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      number: "3",
      title: "3. Offer & Pickup",
      description: "We'll discuss the offer and arrange the pickup or handover.",
      icon: (
        <svg
          className="w-5 h-5 text-[#1880E6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 3h12" />
          <path d="M6 8h12" />
          <path d="M6 13l8.5 8" />
          <path d="M6 8h4.5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      number: "4",
      title: "4. Get Paid",
      description: "Once confirmed, you'll receive the payment.",
      icon: (
        <svg
          className="w-5 h-5 text-[#1880E6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <div className="mt-14 sm:mt-18 pt-10 sm:pt-12 border-t border-[#E3EDF7]">
      {/* Section Heading */}
      <h3 className="text-base sm:text-lg font-[900] text-[#172337] tracking-tight mb-8 text-left">
        What happens next?
      </h3>

      {/* 4-Step Process Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
        {steps.map((step, idx) => (
          <div key={step.number} className="relative flex flex-col items-start">
            {/* Top row with icon and horizontal connecting line */}
            <div className="flex items-center w-full mb-3.5">
              <div className="w-11 h-11 rounded-full bg-[#EBF3FC] border border-[#D0E4FA] text-[#1880E6] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 hover:scale-105">
                {step.icon}
              </div>

              {/* Connecting line between stages on desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block h-[1px] bg-[#E3EDF7] flex-1 mx-3" />
              )}
            </div>

            {/* Step Content */}
            <h4 className="text-sm sm:text-[14.5px] font-bold text-[#172337] tracking-tight">
              {step.title}
            </h4>
            <p className="text-xs sm:text-[12.5px] text-[#55657B] leading-relaxed mt-1 pr-2">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
