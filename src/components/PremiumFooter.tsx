"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, PhoneIcon, MapPin, HeadsetIcon, WhatsAppIcon } from "@/components/Icons";
import { CONTACT_CONFIG, getWhatsAppChatUrl } from "@/config/contact";

interface PremiumFooterProps {
  onOpenQuote?: (category?: string) => void;
}

export function PremiumFooter({ onOpenQuote }: PremiumFooterProps) {
  // Use state & useEffect for dynamic current year to avoid Next.js 16 SSR prerender warning
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  // Categories under "What We Buy"
  const laptopTypes = [
    { name: "Gaming Laptops", href: "/sell?category=laptops&type=gaming" },
    { name: "Business Laptops", href: "/sell?category=laptops&type=business" },
    { name: "Student Laptops", href: "/sell?category=laptops&type=student" },
    { name: "MacBooks", href: "/what-we-buy/macbooks" },
    { name: "Ultrabooks", href: "/sell?category=laptops&type=ultrabooks" },
    { name: "Damaged Laptops", href: "/sell?category=laptops&condition=damaged" },
  ];

  const desktopTypes = [
    { name: "Desktop PCs", href: "/sell?category=desktops" },
    { name: "All-in-One PCs", href: "/sell?category=desktops&type=aio" },
    { name: "Gaming Desktops", href: "/sell?category=desktops&type=gaming" },
    { name: "Workstations", href: "/sell?category=desktops&type=workstation" },
  ];

  const componentTypes = [
    { name: "RAM (DDR3 / DDR4 / DDR5)", href: "/sell?category=ram" },
    { name: "SSD (SATA / NVMe)", href: "/sell?category=ssd" },
    { name: "HDD (Internal / External)", href: "/sell?category=hdd" },
  ];

  // 11 SEO Brand-Targeted Links
  const brandLinks = [
    { label: "Sell Your Apple MacBook", href: "/what-we-buy/macbooks" },
    { label: "Sell Your Dell Laptop", href: "/what-we-buy/dell-laptops" },
    { label: "Sell Your HP Laptop", href: "/what-we-buy/hp-laptops" },
    { label: "Sell Your Lenovo Laptop", href: "/what-we-buy/lenovo-laptops" },
    { label: "Sell Your ASUS Laptop", href: "/what-we-buy/asus-laptops" },
    { label: "Sell Your Acer Laptop", href: "/what-we-buy/acer-laptops" },
    { label: "Sell Your MSI Laptop", href: "/what-we-buy/msi-laptops" },
    { label: "Sell Your Samsung Laptop", href: "/what-we-buy/samsung-laptops" },
    { label: "Sell Your Microsoft Surface", href: "/what-we-buy/microsoft-surface" },
    { label: "Sell Your LG Laptop", href: "/what-we-buy/lg-laptops" },
    { label: "Sell Other Laptop Brands", href: "/sell?device=laptop" },
  ];

  // Hyderabad Service Areas (2 Columns)
  const hyderabadAreasCol1 = [
    "Ameerpet",
    "Kukatpally",
    "Secunderabad",
    "HITEC City",
    "Gachibowli",
    "Madhapur",
    "Kondapur",
    "Banjara Hills",
    "Jubilee Hills",
    "Begumpet",
    "Miyapur",
  ];

  const hyderabadAreasCol2 = [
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
  ];

  // Quick Links
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "What We Buy", href: "/what-we-buy" },
    { name: "Sell Yours", href: "/sell" },
    { name: "The Becho Way", href: "/the-becho-way" },
    { name: "Help", href: "/help" },
  ];

  return (
    <footer
      id="footer"
      aria-label="Laptop Becho Footer & Directory"
      className="w-full bg-white border-t border-[#E3EDF7] relative z-20 text-[#172337]"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-16 sm:pt-20 pb-8">
        {/* ============================================================== */}
        {/* 6-COLUMN FOOTER DIRECTORY GRID                                 */}
        {/* Proportions tuned for perfect text alignment without line breaks */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[0.95fr_0.9fr_1fr_1.4fr_1.05fr_1.05fr] gap-10 md:gap-8 lg:gap-5 xl:gap-7 items-start">
          {/* ========================================================== */}
          {/* COLUMN 01: Brand Identity                                  */}
          {/* ========================================================== */}
          <div className="pr-0 lg:pr-2">
            <Link
              href="/"
              className="group inline-flex items-center gap-1 select-none focus:outline-none"
              aria-label="Laptop Becho Homepage"
            >
              <span className="text-[25px] sm:text-[27px] font-[900] tracking-[-0.04em] text-[#172337] transition-colors">
                Laptop
              </span>
              <span className="text-[25px] sm:text-[27px] font-[900] tracking-[-0.04em] text-[#1880E6] group-hover:text-[#1470cb] transition-colors">
                Becho
              </span>
              <span className="text-[11px] font-bold text-[#1880E6] self-start mt-0.5">
                ™
              </span>
            </Link>

            <p className="mt-3.5 text-[13px] sm:text-[13.5px] leading-[1.65] text-[#5A687D] font-normal max-w-[240px]">
              A simple way to sell your used laptops, desktops and computer
              components across Hyderabad.
            </p>
          </div>

          {/* ========================================================== */}
          {/* COLUMN 02: What We Buy                                     */}
          {/* ========================================================== */}
          <div>
            <h3 className="text-[#172337] font-bold text-[14.5px] sm:text-[15px] mb-3 tracking-tight">
              What We Buy
            </h3>

            {/* Laptops Subdivision */}
            <div className="mb-3.5">
              <h4 className="text-[#172337] font-semibold text-[13px] mb-1.5">
                Laptops
              </h4>
              <ul className="space-y-1">
                {laptopTypes.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-[#5A687D] hover:text-[#1880E6] transition-colors duration-150 py-0.5 group whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1880E6] shrink-0 opacity-80 group-hover:opacity-100" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktops Subdivision */}
            <div className="mb-3.5">
              <h4 className="text-[#172337] font-semibold text-[13px] mb-1.5">
                Desktops
              </h4>
              <ul className="space-y-1">
                {desktopTypes.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-[#5A687D] hover:text-[#1880E6] transition-colors duration-150 py-0.5 group whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1880E6] shrink-0 opacity-80 group-hover:opacity-100" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Components Subdivision */}
            <div>
              <h4 className="text-[#172337] font-semibold text-[13px] mb-1.5">
                Components
              </h4>
              <ul className="space-y-1">
                {componentTypes.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-[#5A687D] hover:text-[#1880E6] transition-colors duration-150 py-0.5 group whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1880E6] shrink-0 opacity-80 group-hover:opacity-100" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ========================================================== */}
          {/* COLUMN 03: Sell Your Laptop by Brand                       */}
          {/* ========================================================== */}
          <div className="lg:pl-5 lg:border-l lg:border-[#EDF3F9]">
            <h3 className="text-[#172337] font-bold text-[14.5px] sm:text-[15px] mb-3 tracking-tight">
              Sell Your Laptop by Brand
            </h3>
            <ul className="space-y-1.5">
              {brandLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[12.5px] sm:text-[13px] text-[#5A687D] hover:text-[#1880E6] transition-colors duration-150 py-0.5 leading-snug whitespace-nowrap group"
                  >
                    <span className="group-hover:translate-x-0.5 inline-block transition-transform duration-150">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ========================================================== */}
          {/* COLUMN 04: Serving Across Hyderabad                        */}
          {/* ========================================================== */}
          <div className="lg:pl-3">
            <h3 className="text-[#172337] font-bold text-[14.5px] sm:text-[15px] mb-3 tracking-tight">
              Serving Across Hyderabad
            </h3>

            {/* Two neat sub-columns of service areas with generous spacing */}
            <div className="grid grid-cols-[auto_auto] gap-x-5 sm:gap-x-5 gap-y-1 text-[12.5px] sm:text-[13px] text-[#5A687D] max-w-fit">
              <div className="space-y-1">
                {hyderabadAreasCol1.map((area) => (
                  <div
                    key={area}
                    className="py-0.5 hover:text-[#172337] transition-colors duration-150 whitespace-nowrap"
                  >
                    {area}
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                {hyderabadAreasCol2.map((area) => (
                  <div
                    key={area}
                    className="py-0.5 hover:text-[#172337] transition-colors duration-150 whitespace-nowrap"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>

            {/* Supporting notice aligned beneath the right subcolumn */}
            <p className="text-[12px] sm:text-[12.5px] text-[#5A687D] mt-3 sm:mt-3.5 font-normal italic text-right pr-4 sm:pr-6">
              And across Hyderabad.
            </p>
          </div>

          {/* ========================================================== */}
          {/* COLUMN 05: Quick Links                                     */}
          {/* ========================================================== */}
          <div className="lg:pl-4 lg:border-l lg:border-[#EDF3F9]">
            <h3 className="text-[#172337] font-bold text-[14.5px] sm:text-[15px] mb-3.5 tracking-tight whitespace-nowrap">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-block text-[13px] sm:text-[13.5px] text-[#5A687D] hover:text-[#1880E6] transition-colors duration-150 py-0.5 whitespace-nowrap"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ========================================================== */}
          {/* COLUMN 06: Contact Our Team                                */}
          {/* ========================================================== */}
          <div className="lg:pl-4 lg:border-l lg:border-[#EDF3F9]">
            <h3 className="text-[#172337] font-bold text-[14.5px] sm:text-[15px] mb-4 tracking-tight">
              Contact Our Team
            </h3>

            {/* Phone Call Area */}
            <div className="flex items-center gap-3 mb-3 group">
              <div className="w-8 h-8 rounded-full bg-[#EBF4FA] text-[#1880E6] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150">
                <PhoneIcon className="w-4 h-4" />
              </div>
              <a
                href={CONTACT_CONFIG.telephoneHref}
                className="text-[16px] sm:text-[17px] font-bold text-[#172337] hover:text-[#1880E6] tracking-tight transition-colors whitespace-nowrap"
                aria-label="Call Laptop Becho at 097634 36459"
              >
                {CONTACT_CONFIG.displayPhone}
              </a>
            </div>

            {/* Compact WhatsApp Action (Prompt Section 9.G) */}
            <div className="flex items-center gap-3 mb-4 group">
              <div className="w-8 h-8 rounded-full bg-[#E7F9EE] text-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150">
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </div>
              <a
                href={getWhatsAppChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] sm:text-[13.5px] font-semibold text-[#172337] hover:text-[#25D366] tracking-tight transition-colors whitespace-nowrap inline-flex items-center gap-1"
                aria-label="Chat with Laptop Becho on WhatsApp"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#25D366]" />
              </a>
            </div>

            {/* Service Region Notice */}
            <div className="flex items-start gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-[#EBF4FA] text-[#1880E6] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <p className="text-[12.5px] sm:text-[13px] leading-snug text-[#5A687D]">
                Serving customers across Hyderabad, Telangana.
              </p>
            </div>

            {/* Thin Separator */}
            <div className="w-full h-px bg-[#EDF3F9] my-4" />

            {/* Support Action Link */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#EBF4FA] text-[#1880E6] flex items-center justify-center shrink-0">
                <HeadsetIcon className="w-4 h-4" />
              </div>
              <Link
                href="/help"
                className="group inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-bold text-[#1880E6] hover:text-[#1470cb] transition-colors"
              >
                <span>Get Support</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM COPYRIGHT AND LEGAL BAR                                 */}
        {/* ============================================================== */}
        <div className="mt-14 sm:mt-18 pt-6 sm:pt-7 border-t border-[#EDF3F9] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] sm:text-[13px] text-[#718296]">
          {/* Dynamic Copyright Year */}
          <div>
            © {currentYear} Laptop Becho. All rights reserved.
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#172337] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <Link
              href="/terms"
              className="hover:text-[#172337] transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <Link
              href="/sitemap.xml"
              className="hover:text-[#172337] transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default PremiumFooter;
