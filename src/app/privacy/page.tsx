import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";

export const metadata: Metadata = {
  title: "Privacy Policy | Laptop Becho",
  description:
    "Learn how Laptop Becho collects, uses, and protects personal information submitted through device quotation enquiries in Hyderabad.",
  alternates: {
    canonical: "https://laptopbecho.in/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      <Navbar />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#E2EDF7] shadow-xs">
          <div className="mb-8 pb-6 border-b border-[#E2EDF7]">
            <span className="text-[12px] font-bold text-[#42A0E7] uppercase tracking-wider">
              Legal Information
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172337] tracking-tight mt-1 mb-3">
              Privacy Policy
            </h1>
            <p className="text-[#5A687D] text-sm">
              Last updated: October 2026 • Effective across Hyderabad, Telangana
            </p>
          </div>

          <div className="space-y-8 text-[#334155] leading-relaxed text-[15px]">
            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">1. Overview</h2>
              <p>
                Laptop Becho (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates an online quotation and device review service for customers looking to sell used laptops, desktops, and computer components in Hyderabad, Telangana. We are committed to maintaining the confidentiality and integrity of your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">2. Information We Collect</h2>
              <p className="mb-2">
                When you submit an enquiry through our quotation form or contact us directly, we may collect:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#5A687D]">
                <li><strong className="text-[#172337]">Device Specifications:</strong> Device category, manufacturer, model series, processor, RAM, storage, functional condition, and photos voluntarily uploaded.</li>
                <li><strong className="text-[#172337]">Contact Details:</strong> Your name, 10-digit mobile phone number, optional email address, and preferred contact channel (Phone or WhatsApp).</li>
                <li><strong className="text-[#172337]">Service Locality:</strong> Your selected Hyderabad neighborhood or area to verify operational coverage.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">3. How We Use Your Information</h2>
              <p className="mb-2">We process customer details strictly for legitimate operational purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#5A687D]">
                <li>Assessing device specifications and preparing an honest valuation.</li>
                <li>Contacting you via phone call or WhatsApp to discuss device condition and quote details.</li>
                <li>Coordinating evaluation and handover logistics within Hyderabad.</li>
                <li>Preventing fraudulent, spam, or duplicate quotation requests.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">4. Data Sharing & Third Parties</h2>
              <p>
                We do not sell, rent, or trade your personal information to third-party marketing companies. Personal data is accessible only to authorized Laptop Becho review personnel and essential infrastructure service providers (such as secure database hosting and official WhatsApp Business notification services) solely to process your enquiry.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">5. Data Retention & Security</h2>
              <p>
                Enquiry records are retained only as long as necessary to facilitate device evaluation, complete transactions, or resolve customer service requests. We implement industry-standard server-side access controls, rate limiting, and encrypted transmission (HTTPS) to safeguard your data.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">6. Contacting Us About Privacy</h2>
              <p>
                If you have questions regarding this Privacy Policy or wish to request the deletion of your submitted enquiry information, please contact our team via phone at{" "}
                <a href="tel:+919763436459" className="text-[#42A0E7] font-semibold hover:underline">
                  +91 97634 36459
                </a>{" "}
                or reach out through our{" "}
                <a href="/help" className="text-[#42A0E7] font-semibold hover:underline">
                  Help page
                </a>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <PremiumFooter />
    </div>
  );
}
