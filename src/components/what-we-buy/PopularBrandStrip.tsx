"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

interface BrandItem {
  name: string;
  slug: string;
  logo?: string;
  width?: number;
  height?: number;
  heightClass?: string;
  isTextOnly?: boolean;
}

const POPULAR_BRANDS: BrandItem[] = [
  {
    name: "Apple",
    slug: "Apple",
    logo: "/brands/apple.svg",
    width: 814,
    height: 1000,
    heightClass: "h-5 sm:h-6",
  },
  {
    name: "Dell",
    slug: "Dell",
    logo: "/brands/dell.svg",
    width: 300,
    height: 300,
    heightClass: "h-5 sm:h-6",
  },
  {
    name: "HP",
    slug: "HP",
    logo: "/brands/hp.svg",
    width: 100,
    height: 100,
    heightClass: "h-5 sm:h-6",
  },
  {
    name: "Lenovo",
    slug: "Lenovo",
    logo: "/brands/lenovo.svg",
    width: 500,
    height: 105,
    heightClass: "h-3.5 sm:h-4",
  },
  {
    name: "ASUS",
    slug: "ASUS",
    logo: "/brands/asus.svg",
    width: 501,
    height: 107,
    heightClass: "h-3.5 sm:h-4",
  },
  {
    name: "Acer",
    slug: "Acer",
    logo: "/brands/acer.svg",
    width: 4151,
    height: 1000,
    heightClass: "h-3.5 sm:h-4",
  },
  {
    name: "MSI",
    slug: "MSI",
    logo: "/brands/msi.svg",
    width: 473,
    height: 119,
    heightClass: "h-3.5 sm:h-4",
  },
  {
    name: "Samsung",
    slug: "Samsung",
    logo: "/brands/samsung.svg",
    width: 7051,
    height: 1080,
    heightClass: "h-3 sm:h-3.5",
  },
  {
    name: "Microsoft",
    slug: "Microsoft",
    logo: "/brands/microsoft.svg",
    width: 338,
    height: 72,
    heightClass: "h-4 sm:h-4.5",
  },
  {
    name: "LG",
    slug: "LG",
    logo: "/brands/lg.svg",
    width: 600,
    height: 275,
    heightClass: "h-4.5 sm:h-5",
  },
  {
    name: "And More",
    slug: "Other",
    isTextOnly: true,
  },
];

export function PopularBrandStrip() {
  return (
    <section aria-labelledby="popular-brands-heading" className="w-full mb-12 sm:mb-14">
      {/* Header Row: Title & View All Link */}
      <div className="flex items-center justify-between mb-5">
        <h2
          id="popular-brands-heading"
          className="text-xl sm:text-2xl font-[900] text-[#172337] tracking-tight"
        >
          Popular Brands We Buy
        </h2>

        <Link
          href="/sell?device=laptop"
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1880E6] hover:text-[#1265B8] transition-colors"
        >
          <span>View All Brands</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* 11 Brand Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-2.5 sm:gap-3">
        {POPULAR_BRANDS.map((brand) => (
          <Link
            key={brand.name}
            href={`/sell?device=laptop&brand=${encodeURIComponent(brand.slug)}`}
            className="bg-white rounded-xl border border-[#E3EDF7] h-14 sm:h-16 flex items-center justify-center px-3 sm:px-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1880E6]/50 hover:shadow-sm group cursor-pointer"
            title={`Sell ${brand.name} Laptops`}
            aria-label={`Sell ${brand.name} Laptops`}
          >
            {brand.isTextOnly ? (
              <span className="text-xs sm:text-[13px] font-bold text-[#172337] group-hover:text-[#1880E6] transition-colors whitespace-nowrap">
                {brand.name}
              </span>
            ) : brand.logo ? (
              <div className="relative w-full h-full flex items-center justify-center p-1">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} Logo`}
                  width={brand.width || 100}
                  height={brand.height || 50}
                  className={`w-auto max-w-full object-contain filter transition-transform duration-200 group-hover:scale-105 ${brand.heightClass || "h-4"}`}
                />
              </div>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
}
