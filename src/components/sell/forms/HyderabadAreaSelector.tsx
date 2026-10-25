"use client";

import React, { useState, useRef, useEffect } from "react";
import { Check } from "@/components/Icons";

function ChevronDown({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function MapPin({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export const HYDERABAD_AREAS = [
  "Ameerpet",
  "Kukatpally",
  "Secunderabad",
  "Madhapur",
  "Gachibowli",
  "HITEC City",
  "Kondapur",
  "Banjara Hills",
  "Jubilee Hills",
  "Begumpet",
  "Miyapur",
  "Manikonda",
  "Uppal",
  "LB Nagar",
  "Dilsukhnagar",
  "Kompally",
  "Mehdipatnam",
  "Nizampet",
  "Chandanagar",
  "Attapur",
  "KPHB",
  "Other Hyderabad Area",
];

interface HyderabadAreaSelectorProps {
  value: string;
  onChange: (area: string) => void;
  customArea: string;
  onChangeCustomArea: (custom: string) => void;
  error?: string;
  customError?: string;
}

export function HyderabadAreaSelector({
  value,
  onChange,
  customArea,
  onChangeCustomArea,
  error,
  customError,
}: HyderabadAreaSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter areas based on search query
  const filteredAreas = HYDERABAD_AREAS.filter((area) =>
    area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isOther = value === "Other Hyderabad Area";

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1.5">
        <label
          htmlFor="hyderabad-area-select"
          className="text-xs sm:text-[13px] font-bold text-[#172337] tracking-tight"
        >
          Pickup Location (Hyderabad) <span className="text-[#E53E3E]">*</span>
        </label>
        <span className="text-[11.5px] text-[#64748B] font-normal">
          We provide free pickup across Hyderabad.
        </span>
      </div>

      <div className="relative" ref={dropdownRef}>
        {/* Trigger Button */}
        <button
          id="hyderabad-area-select"
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen((prev) => !prev);
            if (!isOpen) {
              setTimeout(() => searchInputRef.current?.focus(), 50);
            }
          }}
          className={`w-full flex items-center justify-between px-3.5 sm:px-4 py-3 rounded-xl border bg-white text-left text-[16px] sm:text-sm transition-all duration-200 cursor-pointer select-none ${
            error
              ? "border-[#E53E3E] ring-2 ring-[#E53E3E]/10"
              : isOpen
              ? "border-[#1880E6] ring-3 ring-[#1880E6]/15"
              : "border-[#DFEBF6] hover:border-[#BBD8F0] shadow-sm"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <MapPin
              className={`w-4 h-4 shrink-0 transition-colors ${
                value ? "text-[#1880E6]" : "text-[#8CA0B4]"
              }`}
            />
            <span
              className={`truncate font-medium ${
                value ? "text-[#172337]" : "text-[#8CA0B4]"
              }`}
            >
              {value || "Select your area"}
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#1880E6]" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-50 left-0 right-0 mt-1.5 bg-white border border-[#DFEBF6] rounded-2xl shadow-[0_16px_36px_-8px_rgba(23,35,55,0.14)] overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
            {/* Search filter input */}
            <div className="p-2.5 border-b border-[#EDF3F9] bg-[#F8FAFD]">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search your Hyderabad locality..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-[16px] sm:text-[13px] bg-white border border-[#D5E4F1] rounded-lg text-[#172337] placeholder-[#8CA0B4] focus:outline-none focus:border-[#1880E6] focus:ring-1 focus:ring-[#1880E6]"
              />
            </div>

            {/* Listbox */}
            <ul
              role="listbox"
              className="max-h-60 overflow-y-auto py-1 divide-y divide-[#F6F9FC]"
            >
              {filteredAreas.length > 0 ? (
                filteredAreas.map((area) => {
                  const isSelected = value === area;
                  return (
                    <li
                      key={area}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(area);
                        setIsOpen(false);
                        setSearchQuery("");
                      }}
                      className={`flex items-center justify-between px-4 py-2.5 text-xs sm:text-[13px] cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#F0F7FD] text-[#1880E6] font-bold"
                          : "text-[#334155] hover:bg-[#F6F9FC] hover:text-[#172337]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{area}</span>
                        {area === "Other Hyderabad Area" && (
                          <span className="text-[10px] uppercase tracking-wider text-[#64748B] font-semibold bg-[#EDF3F9] px-1.5 py-0.5 rounded">
                            Specify below
                          </span>
                        )}
                      </span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#1880E6] stroke-[3]" />
                      )}
                    </li>
                  );
                })
              ) : (
                <li className="px-4 py-3 text-xs text-[#8CA0B4] text-center italic">
                  No matching localities found. Try &ldquo;Other Hyderabad Area&rdquo;.
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      {error && (
        <p className="text-[11.5px] font-semibold text-[#E53E3E] mt-1.5 flex items-center gap-1">
          <span>{error}</span>
        </p>
      )}

      {/* Conditional Custom Area Input when "Other Hyderabad Area" is selected */}
      {isOther && (
        <div className="mt-3 pt-1 animate-in fade-in slide-in-from-top-1 duration-200">
          <label
            htmlFor="custom-area-input"
            className="block text-xs sm:text-[12.5px] font-bold text-[#172337] mb-1.5 tracking-tight"
          >
            Enter your area or locality <span className="text-[#E53E3E]">*</span>
          </label>
          <input
            id="custom-area-input"
            type="text"
            value={customArea}
            onChange={(e) => onChangeCustomArea(e.target.value)}
            placeholder="e.g. Manikonda Alkapur Township, Tolichowki, Bachupally..."
            maxLength={80}
            className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border bg-white text-[16px] sm:text-sm text-[#172337] placeholder-[#8CA0B4] transition-all duration-200 focus:outline-none ${
              customError
                ? "border-[#E53E3E] ring-2 ring-[#E53E3E]/10"
                : "border-[#DFEBF6] focus:border-[#1880E6] focus:ring-3 focus:ring-[#1880E6]/15"
            }`}
          />
          {customError && (
            <p className="text-[11.5px] font-semibold text-[#E53E3E] mt-1.5">
              {customError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
