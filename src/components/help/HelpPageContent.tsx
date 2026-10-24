"use client";

import React, { useState } from "react";
import { HelpContactSection } from "./HelpContactSection";
import { HelpTopicDirectory } from "./HelpTopicDirectory";
import { HelpFAQSection } from "./HelpFAQSection";
import { HelpServiceAreasSection } from "./HelpServiceAreasSection";
import { HelpFinalCTA } from "./HelpFinalCTA";

export function HelpPageContent() {
  const [activeCategory, setActiveCategory] = useState<string>("getting-started");

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handleContactTopicJump = (categoryId: string) => {
    setActiveCategory(categoryId);
    const faqEl = document.getElementById("faq-directory");
    if (faqEl) {
      faqEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* SECTION 01: Contact Our Team */}
      <HelpContactSection onSelectTopicCategory={handleContactTopicJump} />

      {/* SECTION 02: Explore Help Topics */}
      <HelpTopicDirectory
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* SECTION 03: Frequently Asked Questions */}
      <HelpFAQSection
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* SECTION 04: Hyderabad Service Areas */}
      <HelpServiceAreasSection />

      {/* SECTION 05: Final Support CTA */}
      <HelpFinalCTA />
    </>
  );
}
