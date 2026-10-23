"use client";

import React from "react";
import { ShieldCheck, TagIcon, RupeeIcon } from "@/components/Icons";

export function DeviceCoverageHighlights() {
  const highlights = [
    {
      title: "All Major Brands",
      description: "We buy leading brands and a wide range of models.",
      icon: <ShieldCheck className="w-5 h-5 text-[#1880E6]" />,
    },
    {
      title: "Laptops & Components",
      description: "Laptops, desktops, RAM, SSD, HDD and more.",
      icon: (
        <svg
          className="w-5 h-5 text-[#1880E6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8 8a2 2 0 0 0 2.828 0l7.172-7.172a2 2 0 0 0 0-2.828l-8-8z" />
          <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Fair & Transparent",
      description: "Get a fair evaluation based on your device details.",
      icon: <RupeeIcon className="w-5 h-5 text-[#1880E6]" />,
    },
    {
      title: "Trusted Process",
      description: "Simple, secure and hassle-free selling experience.",
      icon: (
        <svg
          className="w-5 h-5 text-[#1880E6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
    },
  ];

  return (
    <section aria-label="Laptop Becho Buying Highlights" className="w-full">
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E3EDF7] p-5 sm:p-6 shadow-[0_4px_25px_rgba(23,35,55,0.03)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E3EDF7]">
          {highlights.map((item, idx) => (
            <div
              key={item.title}
              className={`flex items-center gap-3.5 ${
                idx > 0 ? "pt-4 sm:pt-0 lg:pl-6" : ""
              }`}
            >
              {/* Circular Light-Blue Outline Badge */}
              <div className="w-11 h-11 rounded-full bg-[#EBF4FA] border border-[#D0E4FA] text-[#1880E6] flex items-center justify-center shrink-0 shadow-sm">
                {item.icon}
              </div>

              {/* Text Info */}
              <div className="min-w-0">
                <h3 className="text-sm sm:text-[14.5px] font-[900] text-[#172337] tracking-tight leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[12.5px] text-[#55657B] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
