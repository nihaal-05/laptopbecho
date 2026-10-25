import React from "react";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8FAFD] transition-opacity duration-300"
      aria-label="Loading Laptop Becho"
      role="status"
    >
      <div className="flex flex-col items-center">
        {/* Minimal Wordmark */}
        <div className="text-2xl sm:text-3xl font-[900] tracking-tight text-[#172337] flex items-center select-none">
          <span>Laptop</span>
          <span className="text-[#42A0E7] ml-1">Becho</span>
        </div>

        {/* Tagline */}
        <p className="text-[11px] sm:text-xs font-semibold text-[#55657B] tracking-wider uppercase mt-1">
          Purana Laptop? Becho Smart.
        </p>

        {/* Ultra-thin loading bar */}
        <div className="w-32 sm:w-40 h-[2px] bg-[#E3EDF7] rounded-full overflow-hidden mt-5 relative">
          <div className="motion-loading-bar absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#42A0E7] to-transparent rounded-full" />
        </div>
      </div>
    </div>
  );
}
