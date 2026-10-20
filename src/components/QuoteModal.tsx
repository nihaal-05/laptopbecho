"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle, ArrowRight, ShieldCheck, Sparkles } from "./Icons";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export function QuoteModal({ isOpen, onClose, initialCategory = "laptops" }: QuoteModalProps) {
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState("Dell");
  const [condition, setCondition] = useState("good");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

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

  // Approximate realistic quote estimation for Indian market (Hyderabad)
  const getEstimatedPrice = () => {
    let base = 15000;
    if (category === "laptops") base = brand === "Apple" ? 38000 : 18000;
    else if (category === "desktops") base = 14000;
    else if (category === "ram") base = 2200;
    else if (category === "ssd") base = 2800;
    else if (category === "hdd") base = 1200;

    const conditionMultiplier: Record<string, number> = {
      excellent: 1.25,
      good: 1.0,
      flawed: 0.65,
      dead: 0.35,
    };

    const estimate = Math.round(base * (conditionMultiplier[condition] || 1.0));
    return {
      min: Math.round(estimate * 0.9),
      max: Math.round(estimate * 1.15),
    };
  };

  const quote = getEstimatedPrice();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172337]/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#DFEBF6] overflow-hidden p-6 sm:p-8">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#64748B] hover:text-[#172337] hover:bg-[#F1F5F9] transition-colors"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F1FA] text-[#172337] text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#42A0E7]" />
                <span>Instant Valuation • Hyderabad</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-[900] text-[#172337] tracking-tight">
                Get Your Cash Quote
              </h2>
              <p className="text-sm text-[#55657B] mt-1">
                Tell us about your device to get an honest condition-based offer.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Category selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-2">
                  Select Device
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { id: "laptops", label: "Laptop" },
                    { id: "desktops", label: "Desktop" },
                    { id: "ram", label: "RAM" },
                    { id: "ssd", label: "SSD" },
                    { id: "hdd", label: "HDD" },
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setCategory(item.id)}
                      className={`py-2 px-1 text-xs font-semibold rounded-xl border text-center transition-all ${
                        category === item.id
                          ? "bg-[#172337] text-white border-[#172337]"
                          : "bg-[#F8FAFD] text-[#475569] border-[#E2E8F0] hover:bg-[#EFF6FC]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-2">
                  Brand
                </label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#172337] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#42A0E7]"
                >
                  <option value="Dell">Dell</option>
                  <option value="HP">HP</option>
                  <option value="Lenovo">Lenovo</option>
                  <option value="Apple">Apple / MacBook</option>
                  <option value="ASUS">ASUS</option>
                  <option value="Acer">Acer</option>
                  <option value="Samsung">Samsung</option>
                  <option value="MSI">MSI</option>
                  <option value="Crucial / Kingston">Crucial / Kingston</option>
                  <option value="Other">Other Brand</option>
                </select>
              </div>

              {/* Condition Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-2">
                  Condition
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "excellent", label: "Flawless / Like New" },
                    { id: "good", label: "Good Working Order" },
                    { id: "flawed", label: "Minor Issue / Scratches" },
                    { id: "dead", label: "Dead / Not Powering On" },
                  ].map((cond) => (
                    <button
                      type="button"
                      key={cond.id}
                      onClick={() => setCondition(cond.id)}
                      className={`py-2 px-2.5 text-xs font-medium rounded-xl border text-left transition-all ${
                        condition === cond.id
                          ? "bg-[#EFF6FC] border-[#42A0E7] text-[#172337] font-bold"
                          : "bg-white border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFD]"
                      }`}
                    >
                      {cond.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Estimated Valuation Card */}
              <div className="p-4 rounded-2xl bg-[#EEF5FB] border border-[#D5E6F5] flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-[#64748B] block">
                    Estimated Cash Value
                  </span>
                  <span className="text-xl sm:text-2xl font-[900] text-[#172337]">
                    ₹{quote.min.toLocaleString("en-IN")} – ₹{quote.max.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" />
                    Spot UPI / Cash
                  </span>
                </div>
              </div>

              {/* Contact number input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172337] mb-1.5">
                  Your Phone / WhatsApp (Hyderabad)
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-[#CBD5E1] bg-[#F1F5F9] text-xs font-bold text-[#64748B]">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="98765 43210"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-r-xl border border-[#CBD5E1] text-[#172337] text-sm focus:outline-none focus:ring-2 focus:ring-[#42A0E7]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#172337] hover:bg-[#22334f] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <span>Book Free Inspection & Get Cash</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          /* Submission success confirmation */
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-[900] text-[#172337]">
              Quote Request Confirmed!
            </h3>
            <p className="text-sm text-[#55657B] max-w-sm mx-auto">
              Our Hyderabad verification team is reviewing your device details. We will contact you at <strong>+91 {phoneNumber}</strong> within 15 minutes for doorstep evaluation.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full bg-[#172337] text-white text-sm font-semibold hover:bg-[#22334f] transition"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
