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
import { HowItWorksModal } from "@/components/HowItWorksModal";

export default function Home() {
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      {/* Global Sticky Navbar */}
      <Navbar />

      {/* ============================================================== */}
      {/* SECTION 01: Top Homepage Landing Section                       */}
      {/* ============================================================== */}
      <div className="w-full relative flex flex-col justify-between">
        {/* Subtle architectural ambient light beam in background */}
        <div
          className="absolute top-0 right-0 w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] bg-gradient-to-bl from-[#E3EDF7]/50 via-[#EBF3FB]/25 to-transparent pointer-events-none rounded-full blur-3xl -z-10"
          aria-hidden="true"
        />

        {/* Hero Section */}
        <Hero onOpenHowItWorks={() => setHowItWorksOpen(true)} />

        {/* 3. Category Quick Cards Row */}
        <CategoryCards />

        {/* 4. Brand Logo Strip Row */}
        <BrandStrip />
      </div>

      {/* ============================================================== */}
      {/* SECTION 02: Selling Made Simple (4-Step Process)               */}
      {/* ============================================================== */}
      <SellingMadeSimpleSection />

      {/* ============================================================== */}
      {/* SECTION 03: What Determines Your Device's Value?              */}
      {/* ============================================================== */}
      <DeviceValuationSection />

      {/* ============================================================== */}
      {/* SECTION 04: Why Sell to Laptop Becho                          */}
      {/* ============================================================== */}
      <WhySellToLaptopBechoSection />

      {/* ============================================================== */}
      {/* SECTION 05: Choose Your Laptop Brand                          */}
      {/* ============================================================== */}
      <ChooseYourBrandSection />

      {/* ============================================================== */}
      {/* SECTION 06: Hyderabad-Wide Service Coverage                   */}
      {/* ============================================================== */}
      <HyderabadCoverageSection />

      {/* ============================================================== */}
      {/* SECTION 07: FAQs Preview                                      */}
      {/* ============================================================== */}
      <HomepageFAQSection />

      {/* ============================================================== */}
      {/* SECTION 08: Final Conversion CTA                              */}
      {/* ============================================================== */}
      <FinalCTASection />

      {/* ============================================================== */}
      {/* SECTION 09: Premium Informative Footer                         */}
      {/* ============================================================== */}
      <PremiumFooter />

      {/* Interactive Modals */}
      <HowItWorksModal
        isOpen={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
      />
    </main>
  );
}
