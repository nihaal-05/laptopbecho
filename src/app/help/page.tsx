import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { PhoneIcon, MapPin, ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Help & Customer Support | Laptop Becho Hyderabad",
  description:
    "Need assistance selling your used laptop or desktop? Contact the Laptop Becho Hyderabad customer support team via phone or WhatsApp at 097634 36459.",
  alternates: {
    canonical: "https://laptopbecho.in/help",
  },
};

export default function HelpPage() {
  const faqs = [
    {
      q: "How fast is doorstep pickup in Hyderabad?",
      a: "Our team typically arranges same-day or next-day inspection depending on your preferred time slot across major areas including HITEC City, Gachibowli, Kukatpally, Ameerpet, Secunderabad, and Banjara Hills.",
    },
    {
      q: "When and how do I receive payment?",
      a: "Payment is processed immediately on spot during handover. You can receive the funds directly via UPI (Google Pay, PhonePe, Paytm, BHIM) or cash, verified before handover.",
    },
    {
      q: "What documents or items should I keep ready?",
      a: "Please keep a valid government ID (Aadhaar or Driving License), the device's original power charger, and any original purchase bill or box if available.",
    },
    {
      q: "How do I wipe my personal files and data?",
      a: "We recommend backing up your files to an external drive or cloud storage. Sign out of your Google, Microsoft, and iCloud accounts. Our technician will also perform a secure reset during inspection.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-6 pb-20">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5F1FA] text-[#172337] text-xs font-bold uppercase tracking-wider mb-3">
            <span>Customer Care & Support</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-[900] text-[#172337] tracking-tight">
            How Can We <span className="text-[#1880E6]">Help You?</span>
          </h1>
          <p className="mt-3 text-[#55657B] text-sm sm:text-base leading-relaxed">
            Have questions about device evaluation, doorstep inspection slots, or payment? Our Hyderabad team is here to assist you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {/* Phone / WhatsApp */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DFEBF6] shadow-[0_8px_30px_rgba(23,35,55,0.04)] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EBF4FA] text-[#1880E6] flex items-center justify-center mb-4">
                <PhoneIcon className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#172337] mb-1">
                Call or WhatsApp Us
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mb-5">
                Direct phone support for immediate enquiries & pickup scheduling.
              </p>
              <a
                href="tel:+919763436459"
                className="text-2xl font-[900] text-[#172337] hover:text-[#1880E6] transition-colors block mb-1 tracking-tight"
              >
                097634 36459
              </a>
              <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
                Active Support: 9:30 AM – 8:30 PM (Daily)
              </span>
            </div>
            <div className="mt-6 pt-4 border-t border-[#EDF3F9]">
              <a
                href="tel:+919763436459"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#1880E6] text-white text-xs sm:text-sm font-semibold hover:bg-[#1470cb] transition"
              >
                <span>Call Helpline</span>
                <PhoneIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Service Region */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DFEBF6] shadow-[0_8px_30px_rgba(23,35,55,0.04)] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EBF4FA] text-[#1880E6] flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-[#172337] mb-1">
                Hyderabad Coverage Area
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mb-4">
                Doorstep pickup available across all key zones in Hyderabad & Secunderabad.
              </p>
              <div className="flex flex-wrap gap-1.5 text-xs text-[#55657B]">
                {[
                  "Ameerpet",
                  "HITEC City",
                  "Gachibowli",
                  "Kukatpally",
                  "Madhapur",
                  "Kondapur",
                  "Banjara Hills",
                  "Secunderabad",
                  "Miyapur",
                  "Dilsukhnagar",
                ].map((loc) => (
                  <span
                    key={loc}
                    className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#172337] font-medium"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#EDF3F9]">
              <Link
                href="/sell"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#172337] text-white text-xs sm:text-sm font-semibold hover:bg-[#233550] transition"
              >
                <span>Book Doorstep Pickup</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DFEBF6] mb-12">
          <h2 className="text-2xl font-[900] text-[#172337] mb-6 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-[#EDF3F9] pb-5">
                <h3 className="font-bold text-[15px] text-[#172337] mb-1.5">
                  {f.q}
                </h3>
                <p className="text-xs sm:text-sm text-[#55657B] leading-relaxed">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <PremiumFooter />
    </div>
  );
}
