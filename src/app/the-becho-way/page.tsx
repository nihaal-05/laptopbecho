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
  title: "How to Sell Your Old Laptop | Laptop Becho Hyderabad",
  description:
    "Learn how selling your used laptop works with Laptop Becho in Hyderabad. Understand device evaluation criteria, data preparation, offer discussions, and handover.",
  alternates: {
    canonical: "https://laptopbecho.in/the-becho-way",
  },
  openGraph: {
    title: "How to Sell Your Old Laptop | Laptop Becho Hyderabad",
    description:
      "Learn how selling your used laptop works with Laptop Becho in Hyderabad. Understand device evaluation criteria, data preparation, offer discussions, and handover.",
    url: "https://laptopbecho.in/the-becho-way",
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Sell Your Old Laptop | Laptop Becho Hyderabad",
    description:
      "Learn how selling your used laptop works with Laptop Becho in Hyderabad. Understand device evaluation criteria, data preparation, offer discussions, and handover.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://laptopbecho.in",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "The Becho Way",
      item: "https://laptopbecho.in/the-becho-way",
    },
  ],
};

export default function TheBechoWayPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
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
