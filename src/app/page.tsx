"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoryCards } from "@/components/CategoryCards";
import { BrandStrip } from "@/components/BrandStrip";
import { SellingMadeSimpleSection } from "@/components/SellingMadeSimpleSection";
import { DeviceValuationSection } from "@/components/DeviceValuationSection";
import { WhySellToLaptopBechoSection } from "@/components/WhySellToLaptopBechoSection";
import { ChooseYourBrandSection } from "@/components/ChooseYourBrandSection";
import { HyderabadCoverageSection } from "@/components/HyderabadCoverageSection";
import { HomepageFAQSection } from "@/components/HomepageFAQSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { PremiumFooter } from "@/components/PremiumFooter";
import { QuoteModal } from "@/components/QuoteModal";
import { HowItWorksModal } from "@/components/HowItWorksModal";

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("laptops");

  const handleOpenQuote = (category = "laptops") => {
    setSelectedCategory(category);
    setQuoteModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      {/* ============================================================== */}
      {/* SECTION 01: Top Homepage Landing Section                       */}
      {/* ============================================================== */}
      <div className="w-full relative flex flex-col justify-between">
        {/* Subtle architectural ambient light beam in background */}
        <div
          className="absolute top-0 right-0 w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] bg-gradient-to-bl from-[#E3EDF7]/50 via-[#EBF3FB]/25 to-transparent pointer-events-none rounded-full blur-3xl -z-10"
          aria-hidden="true"
        />

        {/* 1. Header / Navbar */}
        <Navbar onOpenQuote={() => handleOpenQuote("laptops")} />

        {/* 2. Hero Section */}
        <Hero
          onOpenQuote={() => handleOpenQuote("laptops")}
          onOpenHowItWorks={() => setHowItWorksOpen(true)}
        />

        {/* 3. Category Quick Cards Row */}
        <CategoryCards onSelectCategory={handleOpenQuote} />

        {/* 4. Brand Logo Strip Row */}
        <BrandStrip />
      </div>

      {/* ============================================================== */}
      {/* SECTION 02: Selling Made Simple (4-Step Process)               */}
      {/* ============================================================== */}
      <SellingMadeSimpleSection onStartSelling={handleOpenQuote} />

      {/* ============================================================== */}
      {/* SECTION 03: What Determines Your Device's Value?              */}
      {/* ============================================================== */}
      <DeviceValuationSection onOpenQuote={() => handleOpenQuote("laptops")} />

      {/* ============================================================== */}
      {/* SECTION 04: Why Sell to Laptop Becho                          */}
      {/* ============================================================== */}
      <WhySellToLaptopBechoSection onOpenQuote={() => handleOpenQuote("laptops")} />

      {/* ============================================================== */}
      {/* SECTION 05: Choose Your Laptop Brand                          */}
      {/* ============================================================== */}
      <ChooseYourBrandSection
        onSelectBrand={() => handleOpenQuote("laptops")}
        onOpenQuote={() => handleOpenQuote("laptops")}
      />

      {/* ============================================================== */}
      {/* SECTION 06: Hyderabad-Wide Service Coverage                   */}
      {/* ============================================================== */}
      <HyderabadCoverageSection onOpenQuote={() => handleOpenQuote("laptops")} />

      {/* ============================================================== */}
      {/* SECTION 07: FAQs Preview                                      */}
      {/* ============================================================== */}
      <HomepageFAQSection />

      {/* ============================================================== */}
      {/* SECTION 08: Final Conversion CTA                              */}
      {/* ============================================================== */}
      <FinalCTASection onOpenQuote={() => handleOpenQuote("laptops")} />

      {/* ============================================================== */}
      {/* SECTION 09: Premium Informative Footer                         */}
      {/* ============================================================== */}
      <PremiumFooter onOpenQuote={handleOpenQuote} />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialCategory={selectedCategory}
      />

      <HowItWorksModal
        isOpen={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
        onOpenQuote={() => handleOpenQuote("laptops")}
      />
    </main>
  );
}
