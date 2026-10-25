"use client";

import React, { useState, useEffect } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { getWhatsAppChatUrl } from "@/config/contact";

export function GlobalWhatsAppButton() {
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Entrance animation delay
    const timer = setTimeout(() => {
      setMounted(true);
    }, 100);

    // Watch for open modal dialogs to subordinate/hide floating button
    const checkModals = () => {
      const dialog = document.querySelector('[role="dialog"]');
      const hasBodyLock = document.body.classList.contains("overflow-hidden");
      setIsModalOpen(Boolean(dialog || hasBodyLock));
    };

    // Check periodically or via mutation observer
    const observer = new MutationObserver(checkModals);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const whatsappHref = getWhatsAppChatUrl();

  // If a modal is open, suppress visibility to prevent obstructing forms/dialogs
  if (isModalOpen) {
    return null;
  }

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-500 ease-out ${
        mounted
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{
        bottom: "max(16px, env(safe-area-inset-bottom, 16px))",
      }}
    >
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.38)] active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        aria-label="Chat with Laptop Becho on WhatsApp"
      >
        {/* Authentic White WhatsApp Symbol */}
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 fill-white transition-transform duration-200 group-hover:scale-105" />

        {/* Desktop Tooltip Label ("Chat on WhatsApp") */}
        <span
          className="hidden md:inline-flex items-center px-3 py-1.5 rounded-full bg-[#172337] text-white text-[12.5px] font-semibold tracking-wide whitespace-nowrap absolute right-[calc(100%+12px)] opacity-0 pointer-events-none translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md border border-[#2A3E5C]"
          aria-hidden="true"
        >
          <span>Chat on WhatsApp</span>
        </span>
      </a>
    </div>
  );
}

export default GlobalWhatsAppButton;
