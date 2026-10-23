"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "./Icons";

interface NavbarProps {
  onOpenQuote?: () => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/", active: pathname === "/" },
    { name: "Sell Yours", href: "/sell", active: pathname === "/sell" || pathname?.startsWith("/sell/") },
    { name: "What We Buy", href: "/what-we-buy", active: pathname?.startsWith("/what-we-buy") },
    { name: "The Becho Way", href: "/the-becho-way", active: pathname === "/the-becho-way" },
    { name: "Help", href: "/help", active: pathname === "/help" },
  ];

  return (
    <header className="w-full relative z-50 pt-5 sm:pt-6 pb-3">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex items-center justify-between">
        {/* Brand Wordmark Logo */}
        <Link
          href="/"
          className="group inline-flex items-center gap-1 select-none focus:outline-none"
          aria-label="Laptop Becho Homepage"
        >
          <span className="text-[25px] sm:text-[27px] font-[900] tracking-[-0.04em] text-[#172337] transition-colors">
            Laptop
          </span>
          <span className="text-[25px] sm:text-[27px] font-[900] tracking-[-0.04em] text-[#42A0E7] group-hover:text-[#328fd4] transition-colors">
            Becho
          </span>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <nav
          className="hidden md:flex items-center space-x-5 lg:space-x-8 xl:space-x-9 text-[14px] lg:text-[15px] font-semibold text-[#172337]"
          aria-label="Main Navigation"
        >
          {navLinks.map((item) => (
            <div key={item.name} className="relative py-1">
              <Link
                href={item.href}
                className={`transition-colors duration-200 hover:text-[#42A0E7] ${
                  item.active ? "text-[#172337] font-bold" : "text-[#172337]/90 font-medium"
                }`}
              >
                {item.name}
              </Link>
              {/* Subtle active state indicator under Sell Yours */}
              {item.active && (
                <span
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-[2.5px] bg-[#42A0E7] rounded-full"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </nav>

        {/* Right CTA Button (Desktop) */}
        <div className="hidden sm:flex items-center">
          <Link
            href="/sell"
            className="group relative inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-[#172337] text-white text-[14px] font-medium tracking-tight shadow-sm hover:bg-[#22334f] hover:shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#172337]/30 cursor-pointer"
          >
            <span>Get My Quote</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            href="/sell"
            className="px-3.5 py-1.5 rounded-full bg-[#172337] text-white text-xs font-medium inline-flex items-center gap-1"
          >
            <span>Quote</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#172337] hover:bg-[#E3EDF7]/50 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-3 px-4 pt-3 pb-5 bg-white/95 backdrop-blur-md border-b border-[#E3EDF7] shadow-lg animate-fade-in">
          <div className="flex flex-col space-y-3.5">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base py-1 px-2 rounded-md ${
                  item.active
                    ? "font-bold text-[#172337] bg-[#E3EDF7]/50"
                    : "text-[#172337]/80 hover:text-[#172337]"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/sell"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#172337] text-white font-medium text-sm shadow"
              >
                <span>Get My Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
