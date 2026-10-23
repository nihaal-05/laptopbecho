"use client";

import React from "react";
import {
  LaptopIcon,
  CpuIcon,
  CheckCircle,
  Scale,
  Banknote,
  UsersIcon,
  ArrowRight,
} from "@/components/Icons";
import { HELP_TOPICS, HelpTopicItem } from "@/data/helpData";

interface HelpTopicDirectoryProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function HelpTopicDirectory({
  activeCategory,
  onSelectCategory,
}: HelpTopicDirectoryProps) {
  const getTopicIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <LaptopIcon className="w-5 h-5 text-[#2D92E2]" />;
      case 1:
        return <CpuIcon className="w-5 h-5 text-[#2D92E2]" />;
      case 2:
        return <CheckCircle className="w-5 h-5 text-[#2D92E2]" />;
      case 3:
        return <Scale className="w-5 h-5 text-[#2D92E2]" />;
      case 4:
        return <Banknote className="w-5 h-5 text-[#2D92E2]" />;
      case 5:
      default:
        return <UsersIcon className="w-5 h-5 text-[#2D92E2]" />;
    }
  };

  const handleCardClick = (categoryId: string) => {
    onSelectCategory(categoryId);
    const faqSection = document.getElementById("faq-directory");
    if (faqSection) {
      faqSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="help-topics"
      aria-labelledby="topics-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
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
              EXPLORE SUPPORT
            </span>
          </div>

          <h2
            id="topics-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            Find answers <br className="sm:hidden" />
            <span className="text-[#2D92E2]">by topic.</span>
          </h2>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            Choose a topic to find the information you need.
          </p>
        </div>

        {/* 6 Help Topics Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {HELP_TOPICS.map((topic, idx) => {
            const isSelected = activeCategory === topic.categoryId;

            return (
              <button
                key={topic.categoryId}
                type="button"
                onClick={() => handleCardClick(topic.categoryId)}
                className={`relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border text-left transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#2D92E2] ${
                  isSelected
                    ? "bg-[#EBF3FB]/50 border-[#2D92E2] shadow-xs ring-1 ring-[#2D92E2]/20"
                    : "bg-white border-[#E3EDF7] hover:border-[#2D92E2]/40 hover:bg-[#F6F9FC]/60 shadow-2xs hover:shadow-xs"
                }`}
              >
                <div>
                  {/* Top Bar: Icon & 2-Digit Index */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E3EDF7] flex items-center justify-center shadow-2xs group-hover:border-[#2D92E2]/30 transition-colors">
                      {getTopicIcon(idx)}
                    </div>
                    <span className="text-xs font-mono font-bold text-[#A0CBEB] group-hover:text-[#2D92E2] transition-colors">
                      {topic.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-[19px] font-bold text-[#172337] tracking-tight mb-2 group-hover:text-[#2D92E2] transition-colors">
                    {topic.title}
                  </h3>

                  <p className="text-[#55657B] text-xs sm:text-[13.5px] leading-relaxed mb-4">
                    {topic.description}
                  </p>

                  {/* Covered tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {topic.coveredItems.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-[#F6F9FC] text-[11px] text-[#55657B] font-medium border border-[#E3EDF7]/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom link indicator */}
                <div className="pt-4 mt-2 border-t border-[#E3EDF7]/70 flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-[#172337] group-hover:text-[#2D92E2] transition-colors">
                    View 4 questions
                  </span>
                  <span className="w-6 h-6 rounded-full bg-[#F6F9FC] group-hover:bg-[#EBF3FB] group-hover:text-[#2D92E2] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
