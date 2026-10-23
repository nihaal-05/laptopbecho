"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, ArrowRight } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandFAQ({ brand }: { brand: BrandConfig }) {
  // State for which FAQ index is open (-1 means all closed)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="brand-faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#F6F9FC]/70 relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading & Context (~4.5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start text-left lg:sticky lg:top-24">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                QUESTIONS &amp; ANSWERS
              </span>
            </div>

            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-4"
            >
              {brand.faqsHeading}
            </h2>

            <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed mb-6">
              Common questions from customers in Hyderabad selling their used, older or surplus {brand.displayName} laptops to Laptop Becho.
            </p>

            <div className="p-5 rounded-2xl bg-white border border-[#E3EDF7] w-full text-left shadow-2xs">
              <div className="flex items-center gap-2.5 mb-2">
                <HelpCircle className="w-4 h-4 text-[#2D92E2]" />
                <h4 className="text-sm font-bold text-[#172337]">Have a different question?</h4>
              </div>
              <p className="text-xs text-[#55657B] leading-relaxed mb-3">
                Check our central help documentation or speak directly with our team.
              </p>
              <Link
                href="/help"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D92E2] hover:text-[#172337] transition-colors group"
              >
                Visit Help Center
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Accordion List (~7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3.5 w-full">
            {brand.faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const headingId = `faq-title-${brand.id}-${index}`;
              const panelId = `faq-panel-${brand.id}-${index}`;

              return (
                <div
                  key={faq.id || index}
                  className={`bg-white border rounded-2xl transition-all duration-200 overflow-hidden text-left ${
                    isOpen
                      ? "border-[#2D92E2]/60 shadow-xs ring-1 ring-[#2D92E2]/20"
                      : "border-[#E3EDF7] hover:border-[#A0CBEB]/60 shadow-2xs"
                  }`}
                >
                  <button
                    type="button"
                    id={headingId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D92E2] rounded-2xl"
                  >
                    <span
                      className={`text-[15px] sm:text-base font-bold pr-4 transition-colors ${
                        isOpen ? "text-[#2D92E2]" : "text-[#172337] group-hover:text-[#2D92E2]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-[#EBF3FB] text-[#2D92E2] rotate-180"
                          : "bg-[#F6F9FC] text-[#55657B] group-hover:bg-[#EBF3FB] group-hover:text-[#2D92E2]"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Accordion panel */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    hidden={!isOpen}
                    className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-[#55657B] text-[14px] sm:text-[14.5px] leading-relaxed border-t border-[#F0F4F8] ${
                      isOpen ? "block" : "hidden"
                    }`}
                  >
                    {faq.answer}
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
