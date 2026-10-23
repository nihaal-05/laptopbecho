"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  FileTextIcon,
  MessageSquareIcon,
  MapPin,
  LaptopIcon,
  RupeeIcon,
} from "@/components/Icons";

/* ============================================================== */
/* Internal SVG Icons                                             */
/* ============================================================== */

function WrenchIcon({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function PaymentCardIcon({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function DevicesIcon({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="14" height="10" x="2" y="4" rx="1.5" />
      <rect width="8" height="12" x="14" y="8" rx="1.5" />
    </svg>
  );
}

/* ============================================================== */
/* Type Definitions & Data                                        */
/* ============================================================== */

export interface FAQItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  question: string;
  answer: string;
}

export const BECHO_WAY_FAQS: FAQItem[] = [
  {
    id: "faq-01",
    icon: LaptopIcon,
    question: "What types of devices do you buy?",
    answer:
      "We buy laptops of all major brands (Apple MacBook, Dell, HP, Lenovo, ASUS, Acer), desktop PCs, gaming rigs, workstations, and components including RAM, SSDs, and HDDs.",
  },
  {
    id: "faq-02",
    icon: ShieldCheck,
    question: "In which condition do you accept devices?",
    answer:
      "We review devices in almost any condition—from brand-new, working, and gently used, to older laptops, devices with cosmetic wear, battery issues, or specific hardware faults.",
  },
  {
    id: "faq-03",
    icon: RupeeIcon,
    question: "How is the offer amount decided?",
    answer:
      "We review the device's brand, model, specifications, condition and current market demand before discussing a possible offer. Every enquiry is assessed transparently without automated guesswork.",
  },
  {
    id: "faq-04",
    icon: WrenchIcon,
    question: "Do you buy damaged or non-working devices?",
    answer:
      "You can describe the issues in the selling form. Our team will review whether the device is eligible for purchase based on recoverable components, parts value, or refurbishment potential.",
  },
  {
    id: "faq-05",
    icon: PaymentCardIcon,
    question: "How does the payment process work?",
    answer:
      "Once an offer is accepted, our team will discuss the available handover arrangements and payment terms with you. Payment is made securely upon physical device verification via your preferred payment mode.",
  },
  {
    id: "faq-06",
    icon: DevicesIcon,
    question: "Do you accept multiple devices or bulk enquiries?",
    answer:
      "Yes. We support corporate IT refreshes, office clearances, startup asset sales, and individuals selling multiple family or work computers with tailored batch logistics across Hyderabad.",
  },
  {
    id: "faq-07",
    icon: MapPin,
    question: "Where do you operate in Hyderabad?",
    answer:
      "We cover all major locations across Hyderabad and Secunderabad, including Hitec City, Gachibowli, Madhapur, Kondapur, Jubilee Hills, Banjara Hills, Kukatpally, Begumpet, and surrounding IT corridors.",
  },
  {
    id: "faq-08",
    icon: FileTextIcon,
    question: "What should I do before selling my device?",
    answer:
      "Back up important files, sign out of personal accounts (Google, Apple ID, Microsoft), and prepare the device as agreed with our team. Do not share passwords or private login details.",
  },
];

/* ============================================================== */
/* Subcomponent 1: Single FAQ Accordion Item                      */
/* ============================================================== */

export function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const IconComponent = item.icon;

  return (
    <div
      className={`w-full rounded-2xl border transition-all duration-200 bg-white overflow-hidden ${
        isOpen
          ? "border-[#2D92E2]/50 shadow-xs"
          : "border-[#E3EDF7] hover:border-[#2D92E2]/30"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
        className="w-full flex items-center justify-between p-4 sm:p-4.5 md:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D92E2]/40 rounded-2xl group transition-colors duration-150 cursor-pointer"
      >
        <div className="flex items-center gap-3 sm:gap-4 pr-3">
          {/* Subtle Category Icon */}
          <div
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
              isOpen
                ? "bg-[#2D92E2] text-white"
                : "bg-[#EBF3FB] text-[#2D92E2] group-hover:bg-[#2D92E2]/15"
            }`}
          >
            <IconComponent className="w-4 h-4" />
          </div>

          {/* Question Text */}
          <span className="text-[14.5px] sm:text-[15.5px] md:text-[16px] font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors duration-200">
            {item.question}
          </span>
        </div>

        {/* Circular Plus/Minus Toggle Icon */}
        <div
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? "bg-[#172337] border-[#172337] text-white rotate-45"
              : "bg-white border-[#2D92E2]/40 text-[#2D92E2] group-hover:border-[#2D92E2]"
          }`}
          aria-hidden="true"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </div>
      </button>

      {/* Accordion Answer Content */}
      <div
        id={`faq-answer-${item.id}`}
        role="region"
        aria-labelledby={`faq-question-${item.id}`}
        className={`transition-all duration-300 ease-in-out px-4 sm:px-5 md:px-5 ${
          isOpen
            ? "max-h-[300px] opacity-100 pb-5 pt-1"
            : "max-h-0 opacity-0 pb-0 pt-0 pointer-events-none"
        }`}
      >
        <div className="pl-11 sm:pl-13 text-[#55657B] text-[13.5px] sm:text-[14px] leading-relaxed border-t border-[#E3EDF7]/70 pt-3">
          {item.answer}
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Subcomponent 2: Right-Side FAQ Accordion List                  */
/* ============================================================== */

export function BechoProcessFAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full lg:w-[52%] flex flex-col justify-start flex-1">
      {/* Top Directory Bar */}
      <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
        <div className="flex items-center gap-2.5">
          <span
            className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
            aria-hidden="true"
          />
          <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
            FREQUENTLY ASKED QUESTIONS
          </span>
        </div>

        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] font-bold tracking-tight select-none font-sans">
          COMMON QUERIES
        </span>
      </div>

      {/* Accordion Items List */}
      <div className="flex flex-col space-y-2.5 sm:space-y-3">
        {BECHO_WAY_FAQS.map((item) => (
          <FAQAccordionItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={() => handleToggle(item.id)}
          />
        ))}
      </div>

      {/* Understated Link Below FAQs */}
      <div className="pt-4 flex items-center justify-end">
        <Link
          href="/help"
          className="inline-flex items-center gap-1.5 text-[13px] sm:text-[13.5px] font-semibold text-[#2D92E2] hover:text-[#172337] transition-colors duration-200 group"
        >
          <span>More questions? Visit Help</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Subcomponent 3: Bottom Final Conversion CTA Panel              */
/* ============================================================== */

export function BechoWayClosingCTA() {
  return (
    <div className="w-full rounded-2xl sm:rounded-3xl bg-[#F6F9FC] border border-[#E3EDF7] p-6 sm:p-8 md:p-10 shadow-2xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Heading & Eyebrow (Cols 1-4) */}
        <div className="lg:col-span-4 flex flex-col text-left">
          <span className="text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] text-[#2D92E2] uppercase font-sans mb-2">
            READY TO SELL YOUR DEVICE?
          </span>
          <h3
            className="font-[900] tracking-[-0.035em] leading-[1.08]"
            style={{
              fontSize: "clamp(2rem, 3.2vw, 3.25rem)",
            }}
          >
            <span className="block text-[#172337]">Get your quote</span>
            <span className="block text-[#2D92E2]">today.</span>
          </h3>
        </div>

        {/* Center Column: Description & Action Buttons (Cols 5-8) */}
        <div className="lg:col-span-4 flex flex-col text-left lg:border-l lg:border-[#E3EDF7] lg:pl-8">
          <p className="text-[#55657B] text-[14px] sm:text-[14.5px] leading-relaxed mb-6 font-normal">
            Share your device details and our team will review them and get back to you with an offer based on its condition and market demand.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* Primary CTA */}
            <Link
              href="/sell"
              className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14px] sm:text-[14.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
            >
              <span>Get My Quote</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                aria-hidden="true"
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/help"
              className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] border border-[#E3EDF7] hover:border-[#2D92E2]/50 text-[14px] sm:text-[14.5px] font-semibold tracking-tight shadow-2xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 cursor-pointer"
            >
              <span>Contact Our Team</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Right Column: 2x2 Trust Highlights (Cols 9-12) */}
        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-4.5 text-left lg:border-l lg:border-[#E3EDF7] lg:pl-8">
          {/* Highlight 1: Simple Process */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shrink-0">
              <FileTextIcon className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12.5px] font-bold text-[#172337] tracking-tight">
                Simple Process
              </span>
              <span className="text-[11.5px] text-[#55657B]">
                Easy and transparent
              </span>
            </div>
          </div>

          {/* Highlight 2: Transparent Evaluation */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12.5px] font-bold text-[#172337] tracking-tight">
                Transparent Evaluation
              </span>
              <span className="text-[11.5px] text-[#55657B]">
                Based on actual details
              </span>
            </div>
          </div>

          {/* Highlight 3: Support at Every Step */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shrink-0">
              <MessageSquareIcon className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12.5px] font-bold text-[#172337] tracking-tight">
                Support at Every Step
              </span>
              <span className="text-[11.5px] text-[#55657B]">
                Our team can assist you
              </span>
            </div>
          </div>

          {/* Highlight 4: Hyderabad-Wide Enquiries */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EBF3FB] flex items-center justify-center text-[#2D92E2] shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12.5px] font-bold text-[#172337] tracking-tight">
                Hyderabad-Wide Enquiries
              </span>
              <span className="text-[11.5px] text-[#55657B]">
                We serve all areas
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Main Export: Section 05 — Questions Before You Sell + Final CTA*/
/* ============================================================== */

export function BechoWayFAQFinalCTASection() {
  return (
    <section
      id="questions-before-you-sell"
      aria-labelledby="faq-section-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ============================================================== */}
        {/* Main Two-Column Balanced Composition                          */}
        {/* ============================================================== */}
        <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-10 xl:gap-14 mb-12 sm:mb-16 lg:mb-20">
          {/* ============================================================== */}
          {/* Left Column: Heading + Intro + Product Photography (~48%)     */}
          {/* ============================================================== */}
          <div className="w-full lg:w-[48%] flex flex-col justify-start text-left shrink-0">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                THE BECHO WAY / SECTION 05
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h2
              id="faq-section-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 4.75rem)",
              }}
            >
              <span className="block text-[#172337]">FAQs &amp;</span>
              <span className="block text-[#2D92E2]">Final Steps.</span>
            </h2>

            {/* Supporting Copy */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[530px] mb-6 sm:mb-8 font-normal">
              Still have questions? Here are some common queries about the process, and your next step to get started with your device enquiry.
            </p>

            {/* Realistic Product Composition Photography */}
            <div className="relative w-full max-w-[520px] group">
              {/* Soft Ice Blue ambient background geometry */}
              <div
                className="absolute w-[440px] h-[320px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-6 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/tbw-sec05-hero-devices.png"
                  alt="Laptop Becho laptop running evaluation portal, desktop tower, SSD, RAM and laptops"
                  width={494}
                  height={224}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 494px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* Right Column: FAQ Accordions (~52%)                           */}
          {/* ============================================================== */}
          <BechoProcessFAQ />
        </div>

        {/* ============================================================== */}
        {/* Bottom Final Conversion Panel                                  */}
        {/* ============================================================== */}
        <BechoWayClosingCTA />
      </div>
    </section>
  );
}
