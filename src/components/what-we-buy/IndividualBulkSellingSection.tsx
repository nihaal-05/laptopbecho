"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  ClockIcon,
  UsersIcon,
  MessageSquareIcon,
} from "@/components/Icons";

function BlueCheckCircle({
  className = "w-4 h-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2D92E2"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export interface SellerCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  bulletPoints: [string, string, string];
  actionHref: string;
  actionAriaLabel: string;
}

export const SELLER_CATEGORIES: SellerCategoryItem[] = [
  {
    id: "01",
    title: "Individual Sellers",
    description:
      "Sell a single laptop, desktop or component of your own with ease. Start with a simple device enquiry.",
    image: "/images/section06-card1-individual.png",
    imageWidth: 180,
    imageHeight: 96,
    bulletPoints: [
      "Personal laptops and desktops",
      "Students, home users and professionals",
      "Individual device review",
    ],
    actionHref: "/sell",
    actionAriaLabel: "Request an individual device quote on Sell Yours page",
  },
  {
    id: "02",
    title: "Multiple Devices",
    description:
      "Got several devices to sell? Share the device types and quantities with our team for review.",
    image: "/images/section06-card2-multiple.png",
    imageWidth: 205,
    imageHeight: 101,
    bulletPoints: [
      "Multiple laptops or desktops",
      "Mixed brands and models",
      "Quantity-based enquiries",
    ],
    actionHref: "/help",
    actionAriaLabel: "Contact team about multiple laptop or desktop enquiries",
  },
  {
    id: "03",
    title: "Office & Business",
    description:
      "Discuss laptops, desktops and IT computer equipment no longer needed by your workplace.",
    image: "/images/section06-card3-office.png",
    imageWidth: 205,
    imageHeight: 86,
    bulletPoints: [
      "Company IT asset disposal",
      "Workstation and desktop groups",
      "Business-owned equipment",
    ],
    actionHref: "/help",
    actionAriaLabel: "Contact team regarding workplace IT equipment evaluation",
  },
  {
    id: "04",
    title: "Corporate & Institutional",
    description:
      "Businesses and institutions can enquire about larger collections of used computing equipment.",
    image: "/images/section06-card4-corporate.png",
    imageWidth: 222,
    imageHeight: 89,
    bulletPoints: [
      "Corporate IT equipment",
      "Large quantity enquiries",
      "Custom evaluation discussions",
    ],
    actionHref: "/help",
    actionAriaLabel: "Contact team for corporate and institutional bulk enquiries",
  },
];

export function IndividualBulkSellingSection() {
  return (
    <section
      id="individual-bulk-selling"
      aria-labelledby="individual-bulk-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* ========================================================================= */}
        {/* MAIN BALANCED LAYOUT: Left (~48%) and Right (~52%)                        */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-10 xl:gap-14 mb-12 sm:mb-16 lg:mb-20">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Editorial copy + Actions + Device Group Photography         */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[47%] xl:w-[48%] flex flex-col justify-start text-left shrink-0">
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4 lg:mb-5">
              <span
                className="w-6 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11.5px] sm:text-[12px] md:text-[12.5px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
                INDIVIDUAL & BULK ENQUIRIES
              </span>
            </div>

            {/* Main Section Heading: Individual & bulk selling made simple. */}
            <h2
              id="individual-bulk-heading"
              className="font-[900] tracking-[-0.038em] leading-[1.05] mb-4 sm:mb-5 lg:mb-6"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 4.65rem)",
              }}
            >
              <span className="block text-[#172337]">
                Individual &amp; bulk
              </span>
              <span className="block text-[#2D92E2]">
                selling made simple.
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="text-[#55657B] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.62] max-w-[530px] mb-6 sm:mb-7 font-normal">
              Whether you have one device or several systems, Laptop Becho handles selling enquiries from individuals, students, offices and businesses across Hyderabad.
            </p>

            {/* Action Buttons: Primary (Get My Quote) & Secondary (Contact Our Team) */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8 sm:mb-10 lg:mb-12">
              <Link
                href="/sell"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#233550] text-[#F6F9FC] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#F6F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/help"
                className="group relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] border border-[#A0CBEB] hover:border-[#2D92E2] text-[#172337] text-[14.5px] sm:text-[15.5px] font-semibold tracking-tight shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 cursor-pointer"
              >
                <span>Contact Our Team</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#172337] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Left-Side Realistic Device Group Photography */}
            <div className="relative w-full max-w-[530px] group">
              {/* Soft Ice Blue ambient background depth */}
              <div
                className="absolute w-[440px] h-[320px] bg-[#A0CBEB]/20 rounded-full blur-3xl pointer-events-none top-6 -left-6"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full">
                <Image
                  src="/images/section06-hero-composition.png"
                  alt="Laptops, PC tower, monitor and computer components Laptop Becho buys across Hyderabad"
                  width={480}
                  height={264}
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 530px"
                  className="w-full h-auto object-contain select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: 2x2 Grid of Four Seller Category Panels                     */}
          {/* ========================================================================= */}
          <div className="w-full lg:w-[53%] xl:w-[52%] flex flex-col justify-start flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {SELLER_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.actionHref}
                  className="group flex flex-col justify-between p-5 sm:p-6 bg-white border border-[#E3EDF7] hover:border-[#2D92E2]/50 hover:bg-[#F8FAFD]/70 active:bg-[#F1F6FB] transition-all duration-200 rounded-2xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2D92E2]/20 shadow-2xs hover:shadow-xs hover:-translate-y-0.5 min-h-[355px] sm:min-h-[375px]"
                  aria-label={category.actionAriaLabel}
                >
                  {/* Top Bar: Number Badge Only */}
                  <div className="flex items-center justify-start w-full mb-3">
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#EBF3FB] text-[#2D92E2] text-[11px] sm:text-[11.5px] font-bold tracking-tight select-none font-sans">
                      {category.id}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col text-left mb-2">
                    <h3 className="text-[18px] sm:text-[19px] md:text-[20px] font-bold text-[#172337] tracking-tight group-hover:text-[#2D92E2] transition-colors duration-200">
                      {category.title}
                    </h3>
                    <p className="text-[#55657B] text-[13px] sm:text-[13.5px] leading-snug mt-1 font-normal">
                      {category.description}
                    </p>
                  </div>

                  {/* Product Photography */}
                  <div className="w-full h-[105px] sm:h-[115px] relative flex items-center justify-center my-2 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={`${category.title} representation for Laptop Becho selling enquiries`}
                      width={category.imageWidth}
                      height={category.imageHeight}
                      unoptimized
                      className="max-h-full w-auto object-contain select-none transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Three Bullet Information Points with Blue Check Icons */}
                  <div className="flex flex-col gap-2 pt-3 mt-auto text-left">
                    {category.bulletPoints.map((point, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <BlueCheckCircle
                          className="w-4 h-4 text-[#2D92E2] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-[12.5px] sm:text-[13px] text-[#475569] font-medium tracking-tight truncate">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM INFORMATION STRIP: Four Service Highlights in a Minimal Container  */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#E3EDF7] rounded-2xl p-5 sm:p-6 md:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 xl:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E3EDF7]/80">
            {/* Item 01: All Enquiries Welcome */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-3 sm:pt-0 sm:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <UsersIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  ALL ENQUIRIES WELCOME
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Individuals, students, offices and organisations across Hyderabad.
                </p>
              </div>
            </div>

            {/* Item 02: Device-Specific Review */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  DEVICE-SPECIFIC REVIEW
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Each device is assessed based on its specific details.
                </p>
              </div>
            </div>

            {/* Item 03: Fair Evaluation */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <ClockIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  FAIR EVALUATION
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Offers are based on actual condition and specifications.
                </p>
              </div>
            </div>

            {/* Item 04: Guidance & Support */}
            <div className="flex items-center gap-3.5 sm:gap-4 pt-4 sm:pt-0 sm:px-4 lg:px-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FB] flex items-center justify-center shrink-0 shadow-xs">
                <MessageSquareIcon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#172337]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col text-left">
                <h5 className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.08em] text-[#172337] uppercase font-sans">
                  GUIDANCE &amp; SUPPORT
                </h5>
                <p className="text-[#55657B] text-[12.5px] sm:text-[13px] leading-snug mt-0.5 font-normal">
                  Our team explains the next steps after enquiry review.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Disclaimer Note */}
        <p className="text-center text-[12px] sm:text-[12.5px] text-[#55657B] mt-5 font-normal">
          Enquiry review and valuation depend on specifications, physical condition and prevailing market demand. Laptop Becho reviews all submissions individually across Hyderabad.
        </p>
      </div>
    </section>
  );
}
