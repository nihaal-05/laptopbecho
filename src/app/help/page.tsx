import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { HelpPageContent } from "@/components/help/HelpPageContent";
import { HELP_FAQS } from "@/data/helpData";

export const metadata: Metadata = {
  title: "Laptop Selling Help & FAQs | Laptop Becho",
  description:
    "Find answers to frequently asked questions about selling laptops, desktops, RAM, SSD, and HDD in Hyderabad. Guidance on valuation, handover, and device preparation.",
  alternates: {
    canonical: "https://laptopbecho.in/help",
  },
  openGraph: {
    title: "Laptop Selling Help & FAQs | Laptop Becho",
    description:
      "Find answers to frequently asked questions about selling laptops, desktops, RAM, SSD, and HDD in Hyderabad. Guidance on valuation, handover, and device preparation.",
    url: "https://laptopbecho.in/help",
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Laptop Selling Help & FAQs | Laptop Becho",
    description:
      "Find answers to frequently asked questions about selling laptops, desktops, RAM, SSD, and HDD in Hyderabad. Guidance on valuation, handover, and device preparation.",
  },
};

export default function HelpPage() {
  // Breadcrumb Schema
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
        name: "Help Center",
        item: "https://laptopbecho.in/help",
      },
    ],
  };

  // FAQPage Schema (faithful representation of the 24 visible questions)
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HELP_FAQS.map((faq) => ({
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
      {/* Breadcrumb JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />

      {/* FAQPage JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      {/* Global Approved Navigation */}
      <Navbar />

      {/* Main Help Center Body (All 5 Sections) */}
      <main className="flex-1 w-full">
        <HelpPageContent />
      </main>

      {/* Global Approved SEO Footer */}
      <PremiumFooter />
    </div>
  );
}
