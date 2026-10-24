import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { HelpPageContent } from "@/components/help/HelpPageContent";
import { HELP_FAQS } from "@/data/helpData";

export const metadata: Metadata = {
  title: "Help Center | Laptop Becho Support & Selling FAQs Hyderabad",
  description:
    "Get help selling your used laptop, desktop, RAM, SSD or HDD in Hyderabad. Find answers about quotations, device condition, payment and Laptop Becho support.",
  alternates: {
    canonical: "https://laptopbecho.in/help",
  },
  openGraph: {
    title: "Help Center | Laptop Becho Support & Selling FAQs Hyderabad",
    description:
      "Get help selling your used laptop, desktop, RAM, SSD or HDD in Hyderabad. Find answers about quotations, device condition, payment and Laptop Becho support.",
    url: "https://laptopbecho.in/help",
    siteName: "Laptop Becho",
    type: "website",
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
