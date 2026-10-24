"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, ArrowRight, Sparkles } from "./Icons";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

const DEVICE_CATEGORIES = [
  { id: "laptop", label: "Laptop" },
  { id: "desktop", label: "Desktop" },
  { id: "ram", label: "RAM" },
  { id: "ssd", label: "SSD" },
  { id: "hdd", label: "HDD" },
];

const LAPTOP_BRANDS = [
  { value: "dell", label: "Dell" },
  { value: "hp", label: "HP" },
  { value: "lenovo", label: "Lenovo" },
  { value: "apple", label: "Apple / MacBook" },
  { value: "asus", label: "ASUS" },
  { value: "acer", label: "Acer" },
  { value: "msi", label: "MSI" },
  { value: "samsung", label: "Samsung" },
  { value: "microsoft", label: "Microsoft Surface" },
  { value: "lg", label: "LG" },
  { value: "other", label: "Other Brand" },
];

const DESKTOP_BRANDS = [
  { value: "dell", label: "Dell" },
  { value: "hp", label: "HP" },
  { value: "lenovo", label: "Lenovo" },
  { value: "apple", label: "Apple / Mac" },
  { value: "custom-built", label: "Custom Built PC" },
  { value: "asus", label: "ASUS" },
  { value: "acer", label: "Acer" },
  { value: "other", label: "Other Brand" },
];

const CONDITIONS = [
  { id: "excellent", label: "Flawless / Like New" },
  { id: "good", label: "Good Working Order" },
  { id: "flawed", label: "Minor Issue / Scratches" },
  { id: "dead", label: "Dead / Not Powering On" },
];

export function QuoteModal({ isOpen, onClose, initialCategory = "laptop" }: QuoteModalProps) {
  const router = useRouter();

  // Normalize initial category (e.g. "laptops" -> "laptop")
  const normalizeCategory = (cat?: string) => {
    if (!cat) return "laptop";
    const norm = cat.toLowerCase().replace(/s$/, "");
    return ["laptop", "desktop", "ram", "ssd", "hdd"].includes(norm) ? norm : "laptop";
  };

  const [category, setCategory] = useState<string>(normalizeCategory(initialCategory));
  const [brand, setBrand] = useState<string>("dell");
  const [condition, setCondition] = useState<string>("good");

  useEffect(() => {
    if (initialCategory) {
      setCategory(normalizeCategory(initialCategory));
    }
  }, [initialCategory]);

  // Adjust default brand when category changes
  const handleCategoryChange = (newCat: string) => {
    setCategory(newCat);
    if (newCat === "laptop") {
      setBrand("dell");
    } else if (newCat === "desktop") {
      setBrand("dell");
    }
  };

  // Keyboard and scroll management
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct target URL to existing /sell journey
    const params = new URLSearchParams();
    params.set("device", category);

    // Only include brand if category is laptop or desktop
    if (category === "laptop" && brand) {
      params.set("brand", brand);
    } else if (category === "desktop" && brand) {
      params.set("brand", brand);
    }

    // Pass condition if selected
    if (condition) {
      params.set("condition", condition);
    }

    // Advance directly to Step 02 (Device Details)
    params.set("step", "2");

    // Close the popup and transition seamlessly to Sell Yours
    onClose();
    router.push(`/sell?${params.toString()}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172337]/50 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#DFEBF6] overflow-hidden p-6 sm:p-8">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#64748B] hover:text-[#172337] hover:bg-[#F1F5F9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1880E6]"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F1FA] text-[#172337] text-xs font-semibold mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#2D92E2]" />
            <span className="font-mono uppercase tracking-wider text-[11px] font-bold">
              QUICK QUOTE START • HYDERABAD
            </span>
          </div>

          <h2
            id="quote-modal-heading"
            className="text-2xl sm:text-3xl font-[900] text-[#172337] tracking-tight"
          >
            Get Your Device Quote
          </h2>

          <p className="text-sm text-[#55657B] mt-1.5 leading-relaxed">
            Select your device type, brand, and condition to continue to our valuation journey.
          </p>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* Device Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-2">
              Select Device
            </label>
            <div className="grid grid-cols-5 gap-2">
              {DEVICE_CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleCategoryChange(item.id)}
                  className={`py-2 px-1 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer ${
                    category === item.id
                      ? "bg-[#172337] text-white border-[#172337] shadow-2xs"
                      : "bg-[#F8FAFD] text-[#475569] border-[#E2E8F0] hover:bg-[#EFF6FC] hover:border-[#CBD5E1]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Manufacturer / Brand Selector (Only for Laptop & Desktop) */}
          {(category === "laptop" || category === "desktop") && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-2">
                Manufacturer / Brand
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#172337] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#2D92E2] cursor-pointer"
              >
                {(category === "laptop" ? LAPTOP_BRANDS : DESKTOP_BRANDS).map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Condition Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-2">
              Device Condition
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CONDITIONS.map((cond) => (
                <button
                  type="button"
                  key={cond.id}
                  onClick={() => setCondition(cond.id)}
                  className={`py-2.5 px-3 text-xs font-medium rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    condition === cond.id
                      ? "bg-[#EFF6FC] border-[#2D92E2] text-[#172337] font-bold ring-1 ring-[#2D92E2]/30"
                      : "bg-white border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFD] hover:border-[#CBD5E1]"
                  }`}
                >
                  <span>{cond.label}</span>
                  {condition === cond.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2D92E2]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Action & Supporting Notice */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-[#172337] hover:bg-[#233550] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#172337]/30"
            >
              <span>Continue to Sell Yours</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <p className="text-xs text-[#55657B] text-center mt-3">
              Continue with your device details to request an offer.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
