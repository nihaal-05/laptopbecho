"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface HomepageFAQSectionProps {
  items?: FAQItem[];
  helpPageUrl?: string;
  showPreviewHint?: boolean;
}

export const DEFAULT_FAQS: FAQItem[] = [
  {
    id: "faq-01",
    question: "What devices can I sell?",
    answer:
      "You can enquire about selling laptops, desktops, RAM, SSDs and HDDs. Acceptance depends on the device details and condition.",
  },
  {
    id: "faq-02",
    question: "How is my device's value calculated?",
    answer:
      "The offer depends on brand, model, specifications, condition and current resale demand.",
  },
  {
    id: "faq-03",
    question: "Can I sell a damaged laptop?",
    answer:
      "You can submit its details for review. Whether we can purchase it depends on the type and extent of damage.",
  },
  {
    id: "faq-04",
    question: "Do you serve customers across Hyderabad?",
    answer:
      "Laptop Becho handles enquiries across Hyderabad. Specific pickup or handover arrangements can be confirmed with our team.",
  },
  {
    id: "faq-05",
    question: "What should I do with my personal data?",
    answer:
      "Back up your important files, sign out of personal accounts and discuss device preparation before handover.",
  },
];

export function HomepageFAQSection({
  items = DEFAULT_FAQS,
  helpPageUrl = "/help",
  showPreviewHint = true,
}: HomepageFAQSectionProps) {
  // First question expanded by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faqs"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-[#F6F9FC] border-t border-[#EDF4FA] overflow-hidden"
      aria-label="Frequently Asked Questions"
    >
      <div className="max-w-[1450px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* TWO-COLUMN ASYMMETRIC GRID (Left ~40%, Right ~60%)            */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* ------------------------------------------------------------ */}
          {/* LEFT COLUMN: Eyebrow, H2 Headline, Copy, Help Link          */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            {/* Eyebrow */}
            <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.16em] text-[#5A687D] uppercase font-sans mb-3 sm:mb-4">
              07 / FREQUENTLY ASKED QUESTIONS
            </span>

            {/* Main Headline */}
            <h2 className="text-[38px] sm:text-[48px] md:text-[54px] lg:text-[58px] font-[900] tracking-[-0.04em] leading-[1.06] mb-4 sm:mb-5">
              <span className="block text-[#172337]">Questions?</span>
              <span className="block text-[#42A0E7]">We&apos;ve got answers.</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#5A687D] text-[15.5px] sm:text-[16.5px] leading-[1.6] max-w-md font-normal mb-6 sm:mb-8">
              Everything you need to know before selling your device.
            </p>

            {/* Simple Text Link to Help Page */}
            <div>
              <Link
                href={helpPageUrl}
                className="group inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-bold text-[#172337] hover:text-[#42A0E7] transition-colors duration-200"
              >
                <span>Explore all questions</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* RIGHT COLUMN: Minimal Interactive FAQ Accordion             */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="w-full border-b border-[#DFEBF6]">
              {items.map((faq, index) => {
                const isOpen = openIndex === index;
                const questionId = `faq-q-${faq.id}`;
                const answerId = `faq-a-${faq.id}`;

                return (
                  <div key={faq.id} className="border-t border-[#DFEBF6]">
                    <h3>
                      <button
                        type="button"
                        id={questionId}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => toggleAccordion(index)}
                        className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left group transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42A0E7] focus-visible:ring-offset-2 rounded-sm"
                      >
                        <span className="text-[16px] sm:text-[17.5px] font-bold text-[#172337] group-hover:text-[#42A0E7] transition-colors duration-150 leading-snug">
                          {faq.question}
                        </span>

                        {/* Minimal plus/minus indicator */}
                        <span
                          className="flex items-center justify-center w-6 h-6 text-[22px] sm:text-[24px] font-light text-[#8BBDE4] group-hover:text-[#42A0E7] transition-transform duration-200 flex-shrink-0 select-none"
                          aria-hidden="true"
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>

                    {/* Smooth Collapsible Answer Container */}
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#5A687D] font-normal pb-5 pt-0.5 pr-4 sm:pr-8">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional Small Preview Hint at bottom */}
            {showPreviewHint && (
              <p className="text-[12.5px] text-[#8EA3BA] mt-6 sm:mt-8 font-normal">
                Interactive design preview — tap a question to expand its answer.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomepageFAQSection;
