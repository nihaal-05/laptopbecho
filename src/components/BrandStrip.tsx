"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BrandItem {
  id: string;
  name: string;
  src: string;
  href: string;
  width: number;
  height: number;
  heightClass: string;
}

const BRANDS: BrandItem[] = [
  {
    id: "apple",
    name: "Apple",
    src: "/brands/apple.svg",
    href: "/what-we-buy/macbooks",
    width: 814,
    height: 1000,
    heightClass: "h-[22px] sm:h-[25px]",
  },
  {
    id: "dell",
    name: "Dell",
    src: "/brands/dell.svg",
    href: "/what-we-buy/dell-laptops",
    width: 300,
    height: 300,
    heightClass: "h-[26px] sm:h-[30px]",
  },
  {
    id: "hp",
    name: "HP",
    src: "/brands/hp.svg",
    href: "/what-we-buy/hp-laptops",
    width: 100,
    height: 100,
    heightClass: "h-[26px] sm:h-[30px]",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    src: "/brands/lenovo.svg",
    href: "/what-we-buy/lenovo-laptops",
    width: 500,
    height: 105,
    heightClass: "h-[16px] sm:h-[18px]",
  },
  {
    id: "asus",
    name: "ASUS",
    src: "/brands/asus.svg",
    href: "/what-we-buy/asus-laptops",
    width: 501,
    height: 107,
    heightClass: "h-[15px] sm:h-[17px]",
  },
  {
    id: "acer",
    name: "Acer",
    src: "/brands/acer.svg",
    href: "/what-we-buy/acer-laptops",
    width: 4151,
    height: 1000,
    heightClass: "h-[15px] sm:h-[17px]",
  },
  {
    id: "msi",
    name: "MSI",
    src: "/brands/msi.svg",
    href: "/what-we-buy/msi-laptops",
    width: 473,
    height: 119,
    heightClass: "h-[15px] sm:h-[17px]",
  },
  {
    id: "samsung",
    name: "Samsung",
    src: "/brands/samsung.svg",
    href: "/what-we-buy/samsung-laptops",
    width: 7051,
    height: 1080,
    heightClass: "h-[13px] sm:h-[15px]",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    src: "/brands/microsoft.svg",
    href: "/what-we-buy/microsoft-surface",
    width: 338,
    height: 72,
    heightClass: "h-[17px] sm:h-[19px]",
  },
  {
    id: "lg",
    name: "LG",
    src: "/brands/lg.svg",
    href: "/what-we-buy/lg-laptops",
    width: 600,
    height: 275,
    heightClass: "h-[21px] sm:h-[24px]",
  },
];

export function BrandStrip() {
  return (
    <section
      className="w-full relative z-10 pt-5 pb-8 sm:pb-12"
      aria-label="Supported Laptop and Desktop Brands"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Responsive Brand Strip Container */}
        <div className="w-full flex items-center justify-between gap-5 sm:gap-6 md:gap-8 overflow-x-auto py-2 no-scrollbar scroll-smooth">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              href={brand.href}
              title={`Sell your ${brand.name} laptop for instant cash`}
              aria-label={`Sell your ${brand.name} laptop`}
              className="flex-shrink-0 flex items-center justify-center transition-all duration-200 hover:opacity-80 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#42A0E7] focus-visible:ring-offset-2 rounded"
            >
              <Image
                src={brand.src}
                alt={`${brand.name} logo`}
                width={brand.width}
                height={brand.height}
                className={`${brand.heightClass} w-auto object-contain pointer-events-none`}
                unoptimized
                priority
              />
            </Link>
          ))}

          {/* Thin Vertical Divider */}
          <div
            className="h-5 sm:h-6 w-[1.5px] bg-[#CFDCE8] flex-shrink-0 mx-0.5 sm:mx-1"
            aria-hidden="true"
          />

          {/* And More (text label only) */}
          <div className="flex-shrink-0">
            <Link
              href="/sell"
              className="text-[13px] sm:text-[14px] font-semibold text-[#172337]/90 hover:text-[#42A0E7] tracking-tight whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#42A0E7] focus-visible:ring-offset-2 rounded px-1"
            >
              And More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
