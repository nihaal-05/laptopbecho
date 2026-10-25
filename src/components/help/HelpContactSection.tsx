"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  ArrowUpRight,
  HelpCircle,
  FileTextIcon,
  Scale,
  UsersIcon,
  ShieldCheck,
  MapPin,
  WhatsAppIcon,
} from "@/components/Icons";
import { CONTACT_CONFIG, getWhatsAppChatUrl } from "@/config/contact";

interface HelpContactSectionProps {
  onSelectTopicCategory?: (categoryId: string) => void;
}

export function HelpContactSection({ onSelectTopicCategory }: HelpContactSectionProps) {
  const supportTopics = [
    {
      title: "Selling Assistance",
      desc: "Need help identifying your device or completing the enquiry?",
      categoryId: "getting-started",
      icon: <HelpCircle className="w-4 h-4 text-[#2D92E2]" />,
    },
    {
      title: "Existing Enquiry",
      desc: "Have a question about an enquiry you've already submitted?",
      categoryId: "evaluation-offers",
      icon: <FileTextIcon className="w-4 h-4 text-[#2D92E2]" />,
    },
    {
      title: "Offers & Evaluation",
      desc: "Want to understand the factors considered during evaluation?",
      categoryId: "evaluation-offers",
      icon: <Scale className="w-4 h-4 text-[#2D92E2]" />,
    },
    {
      title: "Business & Bulk Enquiries",
      desc: "Need to discuss multiple laptops, desktops or components?",
      categoryId: "business-bulk",
      icon: <UsersIcon className="w-4 h-4 text-[#2D92E2]" />,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#F6F9FC]/70 relative pt-8 sm:pt-10 md:pt-12 lg:pt-14 pb-12 sm:py-16 md:py-20 lg:py-24 border-t border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[850px]">

          <h1
            id="contact-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            Real questions. <br className="sm:hidden" />
            <span className="text-[#2D92E2]">Real assistance.</span>
          </h1>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            Prefer to speak with someone? Reach out to our team about your device or selling enquiry.
          </p>
        </div>

        {/* Two-Column Support Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* ========================================================= */}
          {/* LEFT: Primary Contact (Phone) (~5 cols)                    */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 md:p-10 bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/40 rounded-3xl shadow-xs transition-all text-left group">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-xs font-bold tracking-tight mb-6">
                <span className="w-2 h-2 rounded-full bg-[#2D92E2] animate-pulse" />
                <span>Active Telephone Support</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#172337] tracking-tight mb-2">
                Call Laptop Becho
              </h3>

              <p className="text-[#55657B] text-sm sm:text-[15px] leading-relaxed mb-6">
                Have questions about selling your device? Contact our team.
              </p>

              {/* Prominent Official Phone Number Display */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F6F9FC] border border-[#E3EDF7] mb-6">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#55657B] block mb-1">
                  Official Helpline
                </span>
                <a
                  href="tel:+919763436459"
                  className="text-2xl sm:text-3xl font-black text-[#172337] hover:text-[#2D92E2] transition-colors tracking-tight font-mono block"
                >
                  097634 36459
                </a>
                <span className="text-xs text-[#55657B] mt-1 block">
                  Clickable directly on mobile and telephone-enabled devices
                </span>
              </div>
            </div>

            {/* Aligned Contact Action Buttons (Prompt Section 9.E) */}
            <div>
              <div className="space-y-3 mb-4">
                <a
                  href={CONTACT_CONFIG.telephoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white font-bold text-sm sm:text-[15px] transition-all shadow-xs hover:shadow group"
                  aria-label="Call Laptop Becho at 097634 36459"
                >
                  <Phone className="w-4 h-4 text-[#A0CBEB]" />
                  <span>Call Our Team</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A0CBEB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={getWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm sm:text-[15px] transition-all shadow-xs hover:shadow group"
                  aria-label="Chat with Laptop Becho on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#55657B] font-medium justify-center sm:justify-start">
                <MapPin className="w-3.5 h-3.5 text-[#2D92E2] shrink-0" />
                <span>Serving all localities across Hyderabad</span>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT: Common Reasons For Contact (~7 cols)               */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-9 md:p-10 bg-white border border-[#E3EDF7] rounded-3xl shadow-xs text-left">
            <div>
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E3EDF7]">
                <h3 className="text-xs font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                  HOW CAN WE HELP?
                </h3>
                <span className="text-xs text-[#55657B] font-medium">
                  Frequently requested assistance
                </span>
              </div>

              {/* 4 Support Topics List */}
              <div className="divide-y divide-[#E3EDF7]/70">
                {supportTopics.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-4 first:pt-1 last:pb-1 flex items-start justify-between gap-4 group cursor-pointer"
                    onClick={() => onSelectTopicCategory?.(item.categoryId)}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-xl bg-[#F6F9FC] border border-[#E3EDF7] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#2D92E2]/40 transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-[15px] font-bold text-[#172337] group-hover:text-[#2D92E2] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-[#55657B] mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`Jump to ${item.title} questions`}
                      className="text-xs font-semibold text-[#2D92E2] group-hover:translate-x-0.5 transition-transform shrink-0 mt-1"
                    >
                      View FAQs →
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Support Footnote */}
            <div className="mt-6 pt-4 border-t border-[#E3EDF7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#55657B]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2D92E2] shrink-0" />
                <span>Zero obligation discussions &amp; transparent evaluation</span>
              </div>
              <Link
                href="/sell"
                className="font-bold text-[#172337] hover:text-[#2D92E2] transition-colors self-start sm:self-auto"
              >
                Ready to submit details? Start quotation →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
