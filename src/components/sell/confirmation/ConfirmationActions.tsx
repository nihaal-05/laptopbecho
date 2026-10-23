"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "@/components/Icons";

export function ConfirmationActions() {
  return (
    <div className="flex flex-col items-center justify-center mt-8 sm:mt-10">
      {/* Action Buttons Row */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
        {/* Primary Action: Back to Home */}
        <Link
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#172337] hover:bg-[#22334F] text-white text-[15px] font-bold tracking-tight transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group"
        >
          <span>Back to Home</span>
          <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* Secondary Action: Contact Support */}
        <Link
          href="/help"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-[#F6F9FC] text-[#172337] text-[15px] font-bold tracking-tight border border-[#A0CBEB]/80 hover:border-[#1880E6] transition-all duration-200 cursor-pointer group"
        >
          <span>Contact Support</span>
          <ArrowRight className="w-4 h-4 text-[#172337] transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Supporting Notice */}
      <p className="text-xs sm:text-[13px] text-[#64748B] text-center mt-4 font-normal">
        Need to make changes? You can contact our team and share your enquiry reference.
      </p>
    </div>
  );
}
