import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { TheBechoWayHero } from "@/components/the-becho-way/TheBechoWayHero";
import { DeviceEvaluationSection } from "@/components/the-becho-way/DeviceEvaluationSection";
import { AfterSubmissionSection } from "@/components/the-becho-way/AfterSubmissionSection";
import { CompletingTheSaleSection } from "@/components/the-becho-way/CompletingTheSaleSection";
import { BechoWayFAQFinalCTASection } from "@/components/the-becho-way/BechoWayFAQFinalCTASection";

export const metadata: Metadata = {
  title: "How Laptop Becho Works | Sell Used Laptops in Hyderabad",
  description:
    "Discover how Laptop Becho reviews used laptops, desktops and computer components in Hyderabad, from submitting device details to discussing offers and completing a sale.",
  alternates: {
    canonical: "https://laptopbecho.in/the-becho-way",
  },
};

export default function TheBechoWayPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      {/* Global Navigation with The Becho Way automatically highlighted */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 w-full">
        {/* SECTION 01: Hero & Process Visualization */}
        <TheBechoWayHero />

        {/* SECTION 02: How We Evaluate Your Device */}
        <DeviceEvaluationSection />

        {/* SECTION 03: What Happens After You Submit */}
        <AfterSubmissionSection />

        {/* SECTION 04: Completing the Sale */}
        <CompletingTheSaleSection />

        {/* SECTION 05: Questions Before You Sell + Final CTA */}
        <BechoWayFAQFinalCTASection />
      </main>

      {/* Global Footer */}
      <PremiumFooter />
    </div>
  );
}
