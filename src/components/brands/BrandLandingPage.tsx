"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { BrandConfig, BRANDS_DATA } from "@/data/brandsData";
import { BrandHero } from "./BrandHero";
import { BrandModelFamilies } from "./BrandModelFamilies";
import { BrandValueFactors } from "./BrandValueFactors";
import { BrandConditionGuide } from "./BrandConditionGuide";
import { BrandSellingProcess } from "./BrandSellingProcess";
import { BrandFAQ } from "./BrandFAQ";
import { BrandFinalCTA } from "./BrandFinalCTA";
import { ArrowRight } from "@/components/Icons";

export function BrandLandingPage({ brand }: { brand: BrandConfig }) {
  // Other brands for restrained internal navigation (all except the current brand)
  const otherBrands = Object.values(BRANDS_DATA).filter((b) => b.id !== brand.id);

  // JSON-LD structured data for BreadcrumbList
  const breadcrumbStructuredData = {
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
        name: "What We Buy",
        item: "https://laptopbecho.in/what-we-buy",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${brand.displayName} Laptops`,
        item: brand.canonical,
      },
    ],
  };

  // JSON-LD structured data for Brand FAQPage
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: brand.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      {/* Breadcrumb JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />

      {/* Brand FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      {/* Global Navbar */}
      <Navbar />

      {/* Main Content Sections 01 to 07 */}
      <main className="flex-1 w-full">
        {/* SECTION 01: Premium Manufacturer Hero */}
        <BrandHero brand={brand} />

        {/* SECTION 02: Laptop Models We Consider */}
        <BrandModelFamilies brand={brand} />

        {/* SECTION 03: What Influences Resale Value? */}
        <BrandValueFactors brand={brand} />

        {/* SECTION 04: Device Conditions */}
        <BrandConditionGuide brand={brand} />

        {/* SECTION 05: How to Sell Your Laptop */}
        <BrandSellingProcess brand={brand} />

        {/* SECTION 06: Unique Brand-Specific FAQs */}
        <BrandFAQ brand={brand} />

        {/* RESTRAINED INTERNAL NAVIGATION: Other Laptop Brands */}
        <section
          aria-labelledby="other-brands-heading"
          className="w-full bg-white border-b border-[#E3EDF7]/80 py-10 sm:py-12"
        >
          <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3
                  id="other-brands-heading"
                  className="text-sm sm:text-base font-bold text-[#172337] tracking-tight"
                >
                  Selling a Different Brand?
                </h3>
                <p className="text-xs text-[#55657B] mt-0.5">
                  Explore dedicated quotation guides for other popular laptop manufacturers across Hyderabad.
                </p>
              </div>
              <Link
                href="/what-we-buy"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D92E2] hover:text-[#172337] transition-colors shrink-0 group self-start sm:self-auto"
              >
                View all categories
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Compact, clean horizontal pills */}
            <div className="flex flex-wrap gap-2.5">
              {otherBrands.map((b) => (
                <Link
                  key={b.id}
                  href={b.route}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F6F9FC] hover:bg-[#EBF3FB] border border-[#E3EDF7] hover:border-[#2D92E2]/40 text-xs font-semibold text-[#172337] transition-all"
                >
                  <span>{b.displayName}</span>
                  <ArrowRight className="w-3 h-3 text-[#A0CBEB]" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 07: Final Conversion CTA */}
        <BrandFinalCTA brand={brand} />
      </main>

      {/* Global SEO Footer */}
      <PremiumFooter />
    </div>
  );
}
