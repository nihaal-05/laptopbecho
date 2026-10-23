"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "@/components/Icons";

interface HelpHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  totalFaqsCount: number;
}

export function HelpHero({
  searchQuery,
  onSearchChange,
  onClearSearch,
  totalFaqsCount,
}: HelpHeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const quickTags = [
    "Dell",
    "MacBook",
    "Payment",
    "Damaged",
    "Pickup",
    "Model",
    "Hyderabad",
  ];

  const handleTagClick = (tag: string) => {
    onSearchChange(tag);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <section
      id="help-hero"
      aria-labelledby="help-hero-heading"
      className="w-full bg-white relative pt-4 sm:pt-6 pb-12 sm:pb-16 md:pb-20 border-b border-[#E3EDF7]/80"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Breadcrumb Navigation for SEO & Orientation */}
        <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
          <ol className="flex items-center justify-center gap-2 text-xs sm:text-[13px] text-[#55657B]">
            <li>
              <Link href="/" className="hover:text-[#172337] transition-colors">
                Home
              </Link>
            </li>
            <li className="text-[#A0CBEB]">/</li>
            <li className="font-semibold text-[#172337]" aria-current="page">
              Help Center
            </li>
          </ol>
        </nav>

        {/* Centered Editorial Hero Body */}
        <div className="max-w-[850px] mx-auto text-center flex flex-col items-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5">
            <span
              className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
              LAPTOP BECHO / HELP CENTER
            </span>
            <span
              className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
              aria-hidden="true"
            />
          </div>

          {/* Main Heading */}
          <h1
            id="help-hero-heading"
            className="text-[38px] sm:text-[52px] md:text-[64px] lg:text-[76px] font-black text-[#172337] tracking-tight leading-[1.08] mb-4 sm:mb-5 font-sans"
          >
            Need a hand? <br className="hidden sm:inline" />
            <span className="text-[#2D92E2]">We&apos;re here to help.</span>
          </h1>

          {/* Description */}
          <p className="text-[#55657B] text-[16px] sm:text-[18px] md:text-[19px] leading-relaxed max-w-[700px] mb-8 sm:mb-10 font-normal">
            Questions about selling your laptop, getting an offer or understanding the process?
            Find answers below or get in touch with our team.
          </p>

          {/* Premium Help Search Field */}
          <div className="w-full max-w-[680px] relative">
            <div className="relative flex items-center w-full">
              <label htmlFor="help-search-input" className="sr-only">
                Search for answers
              </label>
              <div className="absolute left-4 sm:left-5 text-[#55657B] pointer-events-none">
                <Search className="w-5 h-5 text-[#2D92E2]" />
              </div>
              <input
                ref={inputRef}
                id="help-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search for answers..."
                aria-label="Search frequently asked questions and help topics"
                className="w-full h-14 sm:h-16 pl-12 sm:pl-14 pr-12 sm:pr-14 bg-white border border-[#E3EDF7] hover:border-[#A0CBEB] focus:border-[#2D92E2] focus:ring-4 focus:ring-[#2D92E2]/10 rounded-2xl text-[15px] sm:text-base text-[#172337] placeholder:text-[#55657B]/70 shadow-xs transition-all duration-200 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Clear search input"
                  className="absolute right-3.5 sm:right-4 w-8 h-8 rounded-full bg-[#F6F9FC] hover:bg-[#E3EDF7] text-[#55657B] hover:text-[#172337] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#2D92E2]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Keyword Suggestions */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs text-[#55657B]">
              <span className="font-semibold text-[#172337] text-[11px] sm:text-xs tracking-wider uppercase mr-1">
                Popular:
              </span>
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    searchQuery.toLowerCase() === tag.toLowerCase()
                      ? "bg-[#172337] text-white"
                      : "bg-[#F6F9FC] hover:bg-[#EBF3FB] text-[#172337] border border-[#E3EDF7]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
