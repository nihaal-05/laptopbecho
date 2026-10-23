"use client";

import React, { useState } from "react";
import { HelpHero } from "./HelpHero";
import { HelpContactSection } from "./HelpContactSection";
import { HelpTopicDirectory } from "./HelpTopicDirectory";
import { HelpFAQSection } from "./HelpFAQSection";
import { HelpServiceAreasSection } from "./HelpServiceAreasSection";
import { HelpFinalCTA } from "./HelpFinalCTA";
import { HELP_FAQS } from "@/data/helpData";

export function HelpPageContent() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("getting-started");

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handleContactTopicJump = (categoryId: string) => {
    setSearchQuery("");
    setActiveCategory(categoryId);
    const faqEl = document.getElementById("faq-directory");
    if (faqEl) {
      faqEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* SECTION 01: Premium Help Hero + Search */}
      <HelpHero
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onClearSearch={handleClearSearch}
        totalFaqsCount={HELP_FAQS.length}
      />

      {/* SECTION 02: Contact Our Team */}
      <HelpContactSection onSelectTopicCategory={handleContactTopicJump} />

      {/* SECTION 03: Explore Help Topics */}
      <HelpTopicDirectory
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* SECTION 04: Searchable Frequently Asked Questions */}
      <HelpFAQSection
        searchQuery={searchQuery}
        onClearSearch={handleClearSearch}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* SECTION 05: Hyderabad Service Areas */}
      <HelpServiceAreasSection />

      {/* SECTION 06: Final Support CTA */}
      <HelpFinalCTA />
    </>
  );
}
