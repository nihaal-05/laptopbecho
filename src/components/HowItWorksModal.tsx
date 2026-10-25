"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, LaptopIcon, MapPin, Banknote, CheckCircle, FileTextIcon } from "./Icons";

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HowItWorksModal({ isOpen, onClose }: HowItWorksModalProps) {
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
      title: "Choose your device",
      description: "Laptop, desktop, RAM, SSD or HDD.",
      icon: LaptopIcon,
    },
    {
      step: "02",
      title: "Share the details",
      description: "Tell us the model, specs, condition and optional photos.",
      icon: FileTextIcon,
    },
    {
      step: "03",
      title: "Review your offer",
      description: "We assess your details and share a transparent, condition-based offer.",
      icon: Banknote,
    },
    {
      step: "04",
      title: "Complete the sale",
      description: "Agree on terms, then arrange convenient handover and direct payment in Hyderabad.",
      icon: CheckCircle,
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
            A clear 4-step process for selling your device in Hyderabad.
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

        <div className="flex items-center justify-end pt-3 border-t border-[#EDF2F7]">
          <Link
            href="/sell"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#172337] hover:bg-[#22334f] text-white text-[13px] font-bold shadow-sm hover:shadow transition-all text-center"
          >
            Get My Quote Now
          </Link>
        </div>
      </div>
    </div>
  );
}
