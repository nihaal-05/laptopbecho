"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight, Search, X, Phone, HelpCircle } from "@/components/Icons";
import { HELP_CATEGORIES, HELP_FAQS, HelpFAQItem, HelpCategory } from "@/data/helpData";

interface HelpFAQSectionProps {
  searchQuery?: string;
  onClearSearch?: () => void;
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function HelpFAQSection({
  searchQuery = "",
  onClearSearch,
  activeCategory,
  onSelectCategory,
}: HelpFAQSectionProps) {
  // Currently open accordion question ID
  const [openFaqId, setOpenFaqId] = useState<string | null>("q01-how-to-sell");

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  // Filter FAQs based on search query or active category
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const isSearching = trimmedQuery.length > 0;

  const filteredFaqs = HELP_FAQS.filter((faq) => {
    if (isSearching) {
      const inQuestion = faq.question.toLowerCase().includes(trimmedQuery);
      const inAnswer = faq.answer.toLowerCase().includes(trimmedQuery);
      const inCategory = faq.categoryName.toLowerCase().includes(trimmedQuery);
      const inKeywords = faq.keywords.some((kw) => kw.toLowerCase().includes(trimmedQuery));
      return inQuestion || inAnswer || inCategory || inKeywords;
    }
    return faq.categoryId === activeCategory;
  });

  const activeCategoryObj = HELP_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section
      id="faq-directory"
      aria-labelledby="faq-section-heading"
      className="w-full bg-[#F6F9FC]/70 relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[850px]">
          <div className="flex items-center gap-2.5 mb-3">
            <span
              className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
              COMMON QUESTIONS
            </span>
          </div>

          <h2
            id="faq-section-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            Answers, <br className="sm:hidden" />
            <span className="text-[#2D92E2]">without the confusion.</span>
          </h2>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            Everything you need to know before, during and after your selling enquiry.
          </p>
        </div>

        {/* Search State Indicator Bar (if searching) */}
        {isSearching && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-white border border-[#E3EDF7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#EBF3FB] text-[#2D92E2] flex items-center justify-center shrink-0">
                <Search className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#172337]">
                  Showing {filteredFaqs.length} result{filteredFaqs.length === 1 ? "" : "s"} for &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-xs text-[#55657B]">
                  Searching across questions, answers, and topic keywords.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onClearSearch?.()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6F9FC] hover:bg-[#E3EDF7] text-xs font-bold text-[#172337] transition-colors self-start sm:self-auto shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              Clear Search
            </button>
          </div>
        )}

        {/* Two-Column Support Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ========================================================= */}
          {/* LEFT: Sticky Category Navigation (~27% / 4 cols)          */}
          {/* ========================================================= */}
          <div className="lg:col-span-4 flex flex-col gap-2 lg:sticky lg:top-24">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E3EDF7] shadow-2xs text-left">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#55657B] block mb-3">
                Help Categories
              </span>

              <nav aria-label="FAQ Categories" className="flex flex-col gap-1.5">
                {HELP_CATEGORIES.map((cat) => {
                  const isSelected = !isSearching && activeCategory === cat.id;
                  const catCount = HELP_FAQS.filter((f) => f.categoryId === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        if (isSearching) onClearSearch?.();
                        onSelectCategory(cat.id);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs sm:text-[13.5px] font-bold transition-all ${
                        isSelected
                          ? "bg-[#172337] text-white shadow-2xs"
                          : "text-[#55657B] hover:text-[#172337] hover:bg-[#F6F9FC]"
                      }`}
                    >
                      <span className="truncate pr-2">{cat.name}</span>
                      <span
                        className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                          isSelected ? "bg-white/20 text-white" : "bg-[#F0F4F8] text-[#55657B]"
                        }`}
                      >
                        0{catCount}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Direct Support Jump Box */}
              <div className="mt-5 pt-4 border-t border-[#E3EDF7] text-xs text-[#55657B]">
                <p className="font-semibold text-[#172337] mb-1">Still not sure?</p>
                <p className="mb-3 text-[12px] leading-relaxed">
                  Call our Hyderabad customer desk directly for personal guidance.
                </p>
                <a
                  href="tel:+919763436459"
                  className="inline-flex items-center gap-1.5 font-bold text-[#2D92E2] hover:text-[#172337] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>097634 36459</span>
                </a>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT: FAQ Accordion Directory (~73% / 8 cols)             */}
          {/* ========================================================= */}
          <div className="lg:col-span-8 flex flex-col gap-3.5 w-full">
            {/* Active Category Header (when not searching) */}
            {!isSearching && activeCategoryObj && (
              <div className="mb-2 text-left">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#2D92E2] block mb-1">
                  Active Category
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172337] tracking-tight">
                  {activeCategoryObj.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#55657B] mt-1">
                  {activeCategoryObj.description}
                </p>
              </div>
            )}

            {/* Empty State when no results found */}
            {filteredFaqs.length === 0 ? (
              <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E3EDF7] text-center flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl bg-[#F6F9FC] text-[#55657B] flex items-center justify-center mb-4">
                  <HelpCircle className="w-6 h-6 text-[#2D92E2]" />
                </div>
                <h4 className="text-lg font-bold text-[#172337] mb-1">
                  No matching answers found
                </h4>
                <p className="text-sm text-[#55657B] max-w-[420px] mb-6">
                  Try another keyword or search term, or speak directly with our team.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onClearSearch?.()}
                    className="px-5 py-2.5 rounded-full bg-[#F6F9FC] hover:bg-[#E3EDF7] text-xs font-bold text-[#172337] transition-colors border border-[#E3EDF7]"
                  >
                    Clear Search
                  </button>
                  <a
                    href="#contact"
                    className="px-5 py-2.5 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-xs font-bold text-white transition-colors"
                  >
                    Contact Support →
                  </a>
                </div>
              </div>
            ) : (
              /* Accordion List */
              filteredFaqs.map((faq, index) => {
                const isOpen = openFaqId === faq.id;
                const headingId = `faq-title-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div
                    key={faq.id}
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
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D92E2] rounded-2xl"
                    >
                      <div className="flex items-start gap-3 sm:gap-4 pr-3">
                        <span className="text-xs font-mono font-bold text-[#A0CBEB] group-hover:text-[#2D92E2] mt-0.5 shrink-0 transition-colors">
                          0{index + 1}
                        </span>
                        <span
                          className={`text-[15px] sm:text-[16px] font-bold transition-colors leading-snug ${
                            isOpen ? "text-[#2D92E2]" : "text-[#172337] group-hover:text-[#2D92E2]"
                          }`}
                        >
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#EBF3FB] text-[#2D92E2]"
                            : "bg-[#F6F9FC] text-[#55657B] group-hover:bg-[#EBF3FB] group-hover:text-[#2D92E2]"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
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
                      <p className="mb-3 pl-6 sm:pl-7">{faq.answer}</p>

                      {/* Associated direct page link if available */}
                      {faq.link && (
                        <div className="pl-6 sm:pl-7 pt-2 flex items-center">
                          <Link
                            href={faq.link.href}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D92E2] hover:text-[#172337] transition-colors group"
                          >
                            <span>{faq.link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
