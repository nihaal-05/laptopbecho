"use client";

import React from "react";
import { Check } from "@/components/Icons";

interface StepItem {
  number: string;
  title: string;
}

const STEPS: StepItem[] = [
  { number: "01", title: "Device" },
  { number: "02", title: "Details" },
  { number: "03", title: "Condition" },
  { number: "04", title: "Contact" },
  { number: "05", title: "Review" },
];

interface QuoteProgressIndicatorProps {
  currentStep?: number;
}

export function QuoteProgressIndicator({ currentStep = 1 }: QuoteProgressIndicatorProps) {
  return (
    <nav
      aria-label="Quotation progress"
      className="w-full max-w-[500px]"
    >
      <ol className="flex items-center justify-between w-full">
        {STEPS.map((step, idx) => {
          const stepNum = idx + 1;
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;

          return (
            <React.Fragment key={step.number}>
              {/* Step Circle & Label */}
              <li className="flex flex-col items-center flex-shrink-0 group">
                <div
                  aria-current={isActive ? "step" : undefined}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-[11.5px] sm:text-[12.5px] transition-all duration-200 select-none ${
                    isActive
                      ? "bg-[#1880E6] text-white shadow-sm ring-4 ring-[#1880E6]/15 scale-105"
                      : isCompleted
                      ? "bg-[#1880E6] text-white"
                      : "bg-white text-[#8CA0B4] border border-[#CBD5E1]"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`text-[11.5px] sm:text-[12.5px] mt-1.5 tracking-tight whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-bold text-[#172337]"
                      : isCompleted
                      ? "font-semibold text-[#1880E6]"
                      : "font-medium text-[#8CA0B4]"
                  }`}
                >
                  {step.title}
                </span>
              </li>

              {/* Connecting horizontal line between steps */}
              {idx < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-[1.5px] mx-2 sm:mx-3 mb-5 transition-colors duration-200 ${
                    idx < currentStep - 1 ? "bg-[#1880E6]" : "bg-[#D8E6F3]"
                  }`}
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
