"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, ShieldCheck, CheckCircle } from "@/components/Icons";
import { HYDERABAD_LOCALITIES } from "@/data/helpData";

export function HelpServiceAreasSection() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="w-full bg-white relative py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E3EDF7]/80 scroll-mt-6"
    >
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-14">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14 max-w-[850px]">
          <div className="flex items-center gap-2.5 mb-3">
            <span
              className="w-5 h-[2px] bg-[#2D92E2] rounded-full inline-block shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#172337] uppercase font-sans">
              WHERE WE HELP
            </span>
          </div>

          <h2
            id="service-areas-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172337] tracking-tight leading-tight mb-3"
          >
            Across Hyderabad. <br className="sm:hidden" />
            <span className="text-[#2D92E2]">Here for your tech.</span>
          </h2>

          <p className="text-[#55657B] text-[15px] sm:text-[16px] leading-relaxed">
            Laptop Becho handles device-selling enquiries from customers across Hyderabad.
            Select your locality when submitting your enquiry.
          </p>
        </div>

        {/* Locality Grid Display */}
        <div className="p-7 sm:p-9 md:p-10 rounded-3xl bg-[#F6F9FC]/70 border border-[#E3EDF7] mb-8 text-left">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E3EDF7]">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#2D92E2]" />
              <span className="text-xs font-bold tracking-wider uppercase text-[#172337]">
                Key Hyderabad Service Localities
              </span>
            </div>
            <span className="text-xs text-[#55657B]">
              21+ major zones covered
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
            {HYDERABAD_LOCALITIES.map((area, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#E3EDF7] text-xs font-semibold text-[#172337] shadow-2xs hover:border-[#2D92E2]/40 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2D92E2] shrink-0" />
                <span className="truncate">{area}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#EBF3FB] border border-[#2D92E2]/30 text-xs font-bold text-[#2D92E2] shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D92E2] shrink-0" />
              <span>+ All Other Areas</span>
            </div>
          </div>
        </div>

        {/* Locality Guidance & CTA Card */}
        <div className="p-6 sm:p-8 bg-white border border-[#E3EDF7] rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 text-left shadow-2xs">
          <div className="max-w-[800px]">
            <h4 className="text-[15px] sm:text-[16px] font-bold text-[#172337] flex items-center gap-2 mb-1.5">
              <ShieldCheck className="w-5 h-5 text-[#2D92E2] shrink-0" />
              Don&apos;t see your specific locality listed?
            </h4>
            <p className="text-xs sm:text-[13.5px] text-[#55657B] leading-relaxed">
              If your neighborhood or colony is not in the quick list above, simply select the
              <span className="font-semibold text-[#172337]"> &ldquo;Other Hyderabad Area&rdquo; </span>
              option in the quotation form and provide your pin code or colony name. We review enquiries from all areas in the greater Hyderabad region.
            </p>
          </div>

          <Link
            href="/sell"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#172337] hover:bg-[#1E2E48] text-white font-bold text-xs sm:text-[13px] transition-all shadow-xs hover:shadow shrink-0 self-start md:self-auto"
          >
            <span>Start Your Enquiry</span>
            <ArrowUpRight className="w-4 h-4 text-[#A0CBEB]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
