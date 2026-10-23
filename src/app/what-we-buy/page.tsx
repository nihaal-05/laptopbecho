import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { WhatWeBuyHeroSection } from "@/components/what-we-buy/WhatWeBuyHeroSection";
import { LaptopsWeConsiderSection } from "@/components/what-we-buy/LaptopsWeConsiderSection";
import { DesktopSystemsSection } from "@/components/what-we-buy/DesktopSystemsSection";
import { ComputerComponentsSection } from "@/components/what-we-buy/ComputerComponentsSection";
import { DeviceConditionsSection } from "@/components/what-we-buy/DeviceConditionsSection";
import { IndividualBulkSellingSection } from "@/components/what-we-buy/IndividualBulkSellingSection";
import { WhatWeBuyFinalCTASection } from "@/components/what-we-buy/WhatWeBuyFinalCTASection";

export const metadata: Metadata = {
  title: "What We Buy | Sell Used Laptops, Desktops & Components in Hyderabad | Laptop Becho",
  description:
    "Explore the laptops, desktops, RAM, SSDs and HDDs Laptop Becho considers buying across Hyderabad. Learn what we buy and request your device quote.",
  alternates: {
    canonical: "https://laptopbecho.in/what-we-buy",
  },
};

export default function WhatWeBuyPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      {/* Global Navigation with What We Buy highlighted */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 w-full">
        {/* SECTION 01: Hero Section */}
        <WhatWeBuyHeroSection />

        {/* SECTION 02: Laptops We Consider */}
        <LaptopsWeConsiderSection />

        {/* SECTION 03: Desktop Systems We Buy */}
        <DesktopSystemsSection />

        {/* SECTION 04: Computer Components We Buy */}
        <ComputerComponentsSection />

        {/* SECTION 05: Device Conditions We Consider */}
        <DeviceConditionsSection />

        {/* SECTION 06: Individual & Bulk Selling */}
        <IndividualBulkSellingSection />

        {/* SECTION 07: Final Conversion CTA */}
        <WhatWeBuyFinalCTASection />
      </main>

      {/* Global Footer */}
      <PremiumFooter />
    </div>
  );
}
