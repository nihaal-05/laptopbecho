"use client";

import React from "react";

export function SuccessCheckmark() {
  return (
    <div className="relative flex items-center justify-center w-36 h-36 mx-auto mb-6">
      {/* Soft ambient background glow */}
      <div className="absolute inset-0 rounded-full bg-[#1880E6]/10 blur-xl animate-pulse pointer-events-none" />

      {/* Radiating Sparkles and Tick Marks SVG matching reference */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none text-[#1880E6]"
        viewBox="0 0 144 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle concentric halo ring */}
        <circle
          cx="72"
          cy="72"
          r="46"
          stroke="#E3EDF7"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="opacity-70"
        />

        {/* Radiating Rays / Ticks around checkmark */}
        {/* Top-right ray */}
        <line x1="88" y1="28" x2="94" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Top-left ray */}
        <line x1="56" y1="28" x2="50" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Right ray 1 */}
        <line x1="114" y1="58" x2="124" y2="54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Right ray 2 */}
        <line x1="114" y1="84" x2="124" y2="88" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Left ray 1 */}
        <line x1="30" y1="58" x2="20" y2="54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Left ray 2 */}
        <line x1="30" y1="84" x2="20" y2="88" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Delicate decorative dots */}
        <circle cx="104" cy="38" r="2" fill="currentColor" />
        <circle cx="40" cy="38" r="2" fill="currentColor" />
        <circle cx="102" cy="106" r="1.5" fill="currentColor" />
        <circle cx="42" cy="106" r="1.5" fill="currentColor" />
      </svg>

      {/* Central Vibrant Blue Badge with White Checkmark */}
      <div className="relative z-10 w-20 h-20 sm:w-[84px] sm:h-[84px] rounded-full bg-[#1880E6] flex items-center justify-center shadow-[0_8px_28px_rgba(24,128,230,0.36)] ring-4 ring-[#EAF3FD] transition-transform duration-300 hover:scale-105">
        <svg
          className="w-10 h-10 sm:w-11 sm:h-11 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    </div>
  );
}
