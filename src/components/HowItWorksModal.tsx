"use client";

import React, { useEffect } from "react";
import { X, Sparkles, MapPin, Banknote, ShieldCheck } from "./Icons";

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote?: () => void;
}

export function HowItWorksModal({ isOpen, onClose, onOpenQuote }: HowItWorksModalProps) {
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

  const steps = [
    {
      step: "01",
      title: "Tell Us What You Have",
      description: "Select your laptop, desktop, RAM, SSD, or HDD and let us know its brand and running condition.",
      icon: Sparkles,
    },
    {
      step: "02",
      title: "Get A Fair, Condition-Based Offer",
      description: "No guesswork or arbitrary bargaining. We calculate honest value using current market rates.",
      icon: Banknote,
    },
    {
      step: "03",
      title: "Doorstep Pickup & Spot Payment",
      description: "Our verified executive visits your home or office in Hyderabad, tests the device, and transfers payment on the spot.",
      icon: MapPin,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172337]/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#DFEBF6] overflow-hidden p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#64748B] hover:text-[#172337] hover:bg-[#F1F5F9] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="text-xs font-bold tracking-widest text-[#42A0E7] uppercase block mb-1">
            THE BECHO WAY
          </span>
          <h2 className="text-2xl sm:text-3xl font-[900] text-[#172337] tracking-tight">
            How Laptop Becho Works
          </h2>
          <p className="text-sm text-[#55657B] mt-1">
            Simple, transparent, and built for Hyderabad residents.
          </p>
        </div>

        <div className="space-y-4 mb-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFD] border border-[#E9F0F8]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E5F1FA] text-[#172337] font-bold text-sm flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#42A0E7]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#42A0E7]">{s.step}</span>
                    <h3 className="text-sm font-bold text-[#172337]">{s.title}</h3>
                  </div>
                  <p className="text-xs text-[#55657B] mt-0.5 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#EDF2F7]">
          <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Data Safe & Verified</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote?.();
            }}
            className="px-6 py-2.5 rounded-full bg-[#172337] hover:bg-[#22334f] text-white text-xs font-semibold shadow transition"
          >
            Get My Quote Now
          </button>
        </div>
      </div>
    </div>
  );
}
