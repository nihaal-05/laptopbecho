"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "./Icons";

interface NavbarProps {
  onOpenQuote?: () => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll listener to toggle subtle scrolled shadow/border without changing layout or size
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // 5 navigation links in the exact required order
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "What We Buy", href: "/what-we-buy" },
    { name: "Sell Yours", href: "/sell" },
    { name: "The Becho Way", href: "/the-becho-way" },
    { name: "Help", href: "/help" },
  ];

  // Helper to determine active route (highlights "What We Buy" for manufacturer child routes)
  const isRouteActive = (itemHref: string) => {
    if (!pathname) return false;
    if (itemHref === "/") {
      return pathname === "/";
    }
    if (itemHref === "/what-we-buy") {
      return pathname === "/what-we-buy" || pathname.startsWith("/what-we-buy/");
    }
    if (itemHref === "/sell") {
      return pathname === "/sell" || pathname.startsWith("/sell/");
    }
    return pathname === itemHref || pathname.startsWith(itemHref + "/");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 pointer-events-none ${
          isScrolled ? "py-2 sm:py-2.5" : "py-2.5 sm:py-3.5"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8">
          <div
            className={`w-full h-[66px] sm:h-[70px] px-5 sm:px-7 md:px-8 lg:px-9 bg-white rounded-[18px] sm:rounded-[20px] border flex items-center justify-between transition-all duration-200 pointer-events-auto ${
              isScrolled
                ? "border-[#DCE7F3] shadow-[0_8px_30px_rgba(23,35,55,0.08)]"
                : "border-[#E3EDF7] shadow-[0_2px_14px_rgba(23,35,55,0.04)]"
            }`}
          >
            {/* ============================================================== */}
            {/* ZONE 1 (LEFT): Laptop Becho Wordmark                           */}
            {/* ============================================================== */}
            <div className="flex-1 flex items-center justify-start min-w-0">
              <Link
                href="/"
                className="group inline-flex items-center gap-1 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#058EFE] rounded-lg"
                aria-label="Laptop Becho Homepage"
              >
                <span className="text-[23px] sm:text-[25px] md:text-[26px] font-[900] tracking-[-0.035em] text-[#172337] transition-colors">
                  Laptop
                </span>
                <span className="text-[23px] sm:text-[25px] md:text-[26px] font-[900] tracking-[-0.035em] text-[#058EFE] group-hover:text-[#0477d6] transition-colors">
                  Becho
                </span>
              </Link>
            </div>

            {/* ============================================================== */}
            {/* ZONE 2 (CENTER): Desktop Navigation Links                      */}
            {/* ============================================================== */}
            <nav
              className="hidden md:flex items-center justify-center gap-6 lg:gap-8 xl:gap-9 text-[14.5px] lg:text-[15px] select-none shrink-0"
              aria-label="Main Navigation"
            >
              {navLinks.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <div key={item.name} className="relative py-2 flex flex-col items-center">
                    <Link
                      href={item.href}
                      className={`transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#058EFE] rounded ${
                        active
                          ? "font-bold text-[#172337]"
                          : "font-semibold text-[#172337]/90 hover:text-[#058EFE]"
                      }`}
                    >
                      {item.name}
                    </Link>

                    {/* Minimal accessible-blue active underline */}
                    {active && (
                      <span
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#058EFE] rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* ============================================================== */}
            {/* ZONE 3 (RIGHT): Desktop Get My Quote Pill                      */}
            {/* ============================================================== */}
            <div className="flex-1 hidden md:flex items-center justify-end">
              <Link
                href="/sell"
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 h-[42px] sm:h-[44px] rounded-full bg-[#172337] hover:bg-[#22334f] text-white text-[14px] sm:text-[14.5px] font-semibold tracking-tight transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172337]/40 cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* ============================================================== */}
            {/* MOBILE RIGHT ZONE (< md): Compact Quote CTA + Hamburger        */}
            {/* ============================================================== */}
            <div className="flex md:hidden items-center gap-2 sm:gap-2.5">
              {/* Compact Quote button where viewport permits (>=380px) */}
              <Link
                href="/sell"
                className="hidden min-[380px]:inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 h-[38px] rounded-full bg-[#172337] hover:bg-[#22334f] text-white text-[13px] font-semibold tracking-tight transition-colors"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-3 h-3 text-white/90 shrink-0" aria-hidden="true" />
              </Link>

              {/* Minimal Hamburger Menu Button with 44px WCAG touch target */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="w-11 h-11 rounded-xl bg-[#F6F9FC] border border-[#E3EDF7] hover:bg-[#EEF5FC] flex items-center justify-center text-[#172337] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#058EFE] transition-colors cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-label="Open navigation menu"
              >
                <svg
                  className="w-5 h-5 text-[#172337]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ============================================================== */}
      {/* MOBILE MENU MODAL (Matches "NAVBAR - MOBILE (OPEN MENU)")      */}
      {/* ============================================================== */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 bg-[#172337]/35 backdrop-blur-xs transition-opacity duration-200 animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
          aria-modal="true"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          {/* Card Container */}
          <div
            className="w-full max-w-[390px] mt-2 rounded-[22px] bg-white border border-[#E3EDF7] shadow-2xl p-6 sm:p-7 flex flex-col transition-all duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar: Wordmark on left, Close button on right */}
            <div className="flex items-center justify-between pb-5 border-b border-[#E3EDF7]">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1 focus:outline-none"
                aria-label="Laptop Becho Homepage"
              >
                <span className="text-[22px] font-[900] tracking-[-0.035em] text-[#172337]">
                  Laptop
                </span>
                <span className="text-[22px] font-[900] tracking-[-0.035em] text-[#058EFE]">
                  Becho
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F6F9FC] border border-[#E3EDF7] hover:bg-[#EEF5FC] text-[#172337] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#058EFE] cursor-pointer"
                aria-label="Close navigation menu"
              >
                <svg
                  className="w-4 h-4 text-[#172337]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Navigation Links List (Centered, clean hierarchy) */}
            <nav className="flex flex-col items-center py-6 space-y-4 text-center">
              {navLinks.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-[17px] sm:text-[18px] transition-colors py-1 ${
                      active
                        ? "font-bold text-[#058EFE]"
                        : "font-semibold text-[#172337] hover:text-[#058EFE]"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Bottom Primary CTA Button */}
            <div className="pt-2">
              <Link
                href="/sell"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-[46px] rounded-full bg-[#172337] hover:bg-[#22334f] text-white font-semibold text-[15px] tracking-tight flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4 text-white/90 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
