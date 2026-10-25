import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";

export const metadata: Metadata = {
  title: "Terms of Service | Laptop Becho",
  description:
    "Review the terms and conditions governing used device quotation enquiries, valuation assessments, and transactions with Laptop Becho in Hyderabad.",
  alternates: {
    canonical: "https://laptopbecho.in/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      <Navbar />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[#E2EDF7] shadow-xs">
          <div className="mb-8 pb-6 border-b border-[#E2EDF7]">
            <span className="text-[12px] font-bold text-[#42A0E7] uppercase tracking-wider">
              Legal Agreement
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172337] tracking-tight mt-1 mb-3">
              Terms of Service
            </h1>
            <p className="text-[#5A687D] text-sm">
              Effective across Hyderabad, Telangana • Last revised: October 2026
            </p>
          </div>

          <div className="space-y-8 text-[#334155] leading-relaxed text-[15px]">
            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">1. Acceptance of Terms</h2>
              <p>
                By accessing the Laptop Becho website (laptopbecho.in) or submitting a device quotation enquiry, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">2. Quotation and Valuation Process</h2>
              <p className="mb-2">
                All initial quotations provided via phone, WhatsApp, or through this website are preliminary estimates based entirely on the hardware specifications, cosmetic tier, and operational descriptions provided by you.
              </p>
              <p>
                A final valuation is confirmed only following physical inspection and functional verification of the device. If the physical condition, internal specifications, or operational status differs from the initial submission, an adjusted offer will be discussed before proceeding. You are under no obligation to accept any revised offer.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">3. Device Ownership & Legal Eligibility</h2>
              <p className="mb-2">
                By offering any laptop, desktop, or computer component for evaluation or sale to Laptop Becho, you affirm and warrant that:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#5A687D]">
                <li>You are the lawful owner of the device, or are duly authorized by the owner to negotiate and sell it.</li>
                <li>The device is free of any liens, company asset encumbrances, or third-party ownership claims.</li>
                <li>The device is not stolen, counterfeit, or obtained through illegal means.</li>
                <li>You are at least 18 years of age and legally competent to enter into a binding agreement.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">4. Customer Data Responsibility</h2>
              <p>
                You are solely responsible for backing up personal data and performing a factory reset / data wipe prior to handing over any laptop, desktop, SSD, or HDD. You must remove all personal accounts, BIOS passwords, and tracking locks (such as Apple iCloud / &quot;Find My&quot; locks, Google accounts, or Microsoft BitLocker encryption). Laptop Becho is not responsible for data loss or personal files remaining on handed-over equipment.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">5. Service Region & Jurisdiction</h2>
              <p>
                Laptop Becho provides services exclusively within Hyderabad, Telangana, India. Any dispute arising out of or relating to these terms or our services shall be subject to the exclusive jurisdiction of the competent courts in Hyderabad.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#172337] mb-2">6. Contact Information</h2>
              <p>
                For questions regarding these Terms of Service, contact our team directly at{" "}
                <a href="tel:+919763436459" className="text-[#42A0E7] font-semibold hover:underline">
                  +91 97634 36459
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
