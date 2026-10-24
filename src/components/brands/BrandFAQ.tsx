"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "@/components/Icons";
import { BrandConfig } from "@/data/brandsData";

export function BrandFAQ({ brand }: { brand: BrandConfig }) {
  // State for which FAQ index is open (-1 means all closed)
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default for immediate preview

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="brand-faq"
      aria-labelledby="faq-heading"
      className="w-full bg-white relative py-14 sm:py-20 lg:py-24 border-b border-[#E3EDF7] scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading & Help Reference */}
          <div className="lg:col-span-5 flex flex-col items-start text-left lg:sticky lg:top-24">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs font-bold text-[#2D92E2] tracking-wider uppercase">
                06
              </span>
              <span className="text-[#A0CBEB]" aria-hidden="true">/</span>
              <span className="text-xs font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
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
              Practical answers for customers in Hyderabad selling their used, older or surplus {brand.displayName} laptops to Laptop Becho.
            </p>

            <div className="p-5 rounded-2xl bg-[#F8FAFD] border border-[#E3EDF7] w-full text-left">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-4 h-4 text-[#2D92E2]" />
                <h3 className="text-sm font-bold text-[#172337]">Need specific hardware advice?</h3>
              </div>
              <p className="text-xs text-[#55657B] leading-relaxed mb-3">
                Visit our centralized knowledge base or reach out directly for guidance on unlisted models.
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

          {/* Right Column: Typography-Focused Minimal FAQ Rows with Thin Separators */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#E3EDF7]">
            {brand.faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const headingId = `faq-title-${brand.id}-${index}`;
              const panelId = `faq-panel-${brand.id}-${index}`;

              return (
                <div
                  key={faq.id || index}
                  className="border-b border-[#E3EDF7] transition-colors"
                >
                  <button
                    type="button"
                    id={headingId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-5 sm:py-6 flex items-start justify-between text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D92E2]"
                  >
                    <span
                      className={`text-[15px] sm:text-base font-bold pr-6 transition-colors leading-snug ${
                        isOpen ? "text-[#2D92E2]" : "text-[#172337] group-hover:text-[#2D92E2]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    {/* Minimalist Plus / Minus Toggle */}
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 font-mono text-sm font-bold ${
                        isOpen
                          ? "bg-[#172337] text-white"
                          : "bg-[#F0F4F8] text-[#55657B] group-hover:bg-[#EBF3FB] group-hover:text-[#2D92E2]"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {/* Clean Typography Accordion Panel */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    hidden={!isOpen}
                    className={`pb-6 pr-4 sm:pr-8 text-[#55657B] text-[14px] sm:text-[14.5px] leading-relaxed ${
                      isOpen ? "block animate-fadeIn" : "hidden"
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
