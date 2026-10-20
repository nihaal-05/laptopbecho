"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";

export interface BrandDirectoryItem {
  id: string;
  name: string;
  sublabel: string;
  modelsDescription?: string;
  logoUrl: string;
  logoWidth: number;
  logoHeight: number;
  route: string;
}

interface ChooseYourBrandSectionProps {
  onSelectBrand?: (brandId: string) => void;
  onOpenQuote?: () => void;
  brands?: BrandDirectoryItem[];
}

export const DEFAULT_BRANDS: BrandDirectoryItem[] = [
  {
    id: "apple",
    name: "Apple",
    sublabel: "MacBook & more",
    modelsDescription: "MacBook Air, MacBook Pro & Mac mini",
    logoUrl: "/images/brand-exact-apple.png",
    logoWidth: 38,
    logoHeight: 38,
    route: "/what-we-buy/macbooks",
  },
  {
    id: "dell",
    name: "Dell",
    sublabel: "Laptops & Desktops",
    modelsDescription: "Inspiron, XPS, Latitude & Alienware",
    logoUrl: "/images/brand-exact-dell.png",
    logoWidth: 42,
    logoHeight: 42,
    route: "/what-we-buy/dell-laptops",
  },
  {
    id: "hp",
    name: "HP",
    sublabel: "Laptops & Desktops",
    modelsDescription: "Pavilion, Envy, Spectre, EliteBook & OMEN",
    logoUrl: "/images/brand-exact-hp.png",
    logoWidth: 42,
    logoHeight: 42,
    route: "/what-we-buy/hp-laptops",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    sublabel: "ThinkPad & more",
    modelsDescription: "ThinkPad, IdeaPad, Yoga & Legion",
    logoUrl: "/images/brand-exact-lenovo.png",
    logoWidth: 78,
    logoHeight: 24,
    route: "/what-we-buy/lenovo-laptops",
  },
  {
    id: "asus",
    name: "ASUS",
    sublabel: "Laptops & Gaming",
    modelsDescription: "Zenbook, Vivobook, TUF Gaming & ROG",
    logoUrl: "/images/brand-exact-asus.png",
    logoWidth: 74,
    logoHeight: 22,
    route: "/what-we-buy/asus-laptops",
  },
  {
    id: "acer",
    name: "Acer",
    sublabel: "Laptops & Desktops",
    modelsDescription: "Aspire, Swift, Spin, Predator & Nitro",
    logoUrl: "/images/brand-exact-acer.png",
    logoWidth: 70,
    logoHeight: 20,
    route: "/what-we-buy/acer-laptops",
  },
  {
    id: "msi",
    name: "MSI",
    sublabel: "Gaming Laptops",
    modelsDescription: "Modern, Stealth, Raider & Katana Series",
    logoUrl: "/images/brand-exact-msi.png",
    logoWidth: 84,
    logoHeight: 32,
    route: "/what-we-buy/msi-laptops",
  },
  {
    id: "samsung",
    name: "Samsung",
    sublabel: "Laptops & Notebooks",
    modelsDescription: "Galaxy Book, Book Pro & Notebook Series",
    logoUrl: "/images/brand-exact-samsung.png",
    logoWidth: 82,
    logoHeight: 18,
    route: "/what-we-buy/samsung-laptops",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    sublabel: "Surface & Laptops",
    modelsDescription: "Surface Pro, Surface Laptop & Surface Studio",
    logoUrl: "/images/brand-exact-microsoft.png",
    logoWidth: 32,
    logoHeight: 32,
    route: "/what-we-buy/microsoft-surface",
  },
  {
    id: "lg",
    name: "LG",
    sublabel: "Laptops & more",
    modelsDescription: "LG gram, Ultra & UltraGear Series",
    logoUrl: "/images/brand-exact-lg.png",
    logoWidth: 68,
    logoHeight: 32,
    route: "/what-we-buy/lg-laptops",
  },
];

export function ChooseYourBrandSection({
  onSelectBrand,
  onOpenQuote,
  brands = DEFAULT_BRANDS,
}: ChooseYourBrandSectionProps) {
  const handleCardClick = (e: React.MouseEvent, brandId: string) => {
    // If an interactive quote handler is provided, invoke it for immediate quotation
    if (onSelectBrand) {
      e.preventDefault();
      onSelectBrand(brandId);
    }
  };

  return (
    <section
      id="choose-your-brand"
      className="w-full relative py-16 sm:py-20 md:py-24 bg-white overflow-hidden"
      aria-label="Choose Your Laptop Brand"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* SECTION HEADER: Eyebrow, Display H2, Supporting Copy           */}
        {/* ============================================================== */}
        <div className="max-w-3xl mb-10 sm:mb-12 lg:mb-14">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-4">
            <span
              className="w-7 sm:w-8 h-[2px] bg-[#42A0E7] rounded-full inline-block"
              aria-hidden="true"
            />
            <span className="text-[11.5px] sm:text-[12.5px] font-bold tracking-[0.16em] text-[#172337]/90 uppercase font-sans">
              CHOOSE YOUR BRAND
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="text-[38px] sm:text-[50px] md:text-[58px] lg:text-[64px] font-[900] tracking-[-0.04em] leading-[1.05] mb-4 sm:mb-5">
            <span className="block text-[#172337]">Find your laptop brand</span>
            <span className="block text-[#42A0E7]">and get your quote.</span>
          </h2>

          {/* Supporting Copy */}
          <p className="text-[#55657B] text-[15.5px] sm:text-[16.5px] leading-[1.62] max-w-2xl font-normal">
            Select your laptop brand to start the selling process. Each brand has a dedicated page
            with valuation information, popular models and a quick quotation flow.
          </p>
        </div>

        {/* ============================================================== */}
        {/* BRAND DIRECTORY GRID (5 columns x 2 rows on desktop)           */}
        {/* ============================================================== */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4 mb-12 sm:mb-14">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/sell?brand=${brand.id}`}
              onClick={(e) => handleCardClick(e, brand.id)}
              className="group relative flex flex-col justify-between p-4 sm:p-5 lg:p-5 rounded-2xl bg-white border border-[#DFEBF6] hover:border-[#BCE0F8] hover:bg-[#F9FBFE] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42A0E7] focus-visible:ring-offset-2 select-none"
              aria-label={`Select ${brand.name} to view valuation and get a quote`}
            >
              {/* Top row: Brand Logo + Interactive circular Arrow badge */}
              <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                {/* Brand Logo Container */}
                <div className="h-9 sm:h-10 flex items-center justify-start">
                  <Image
                    src={brand.logoUrl}
                    alt={`${brand.name} logo`}
                    width={brand.logoWidth}
                    height={brand.logoHeight}
                    className="max-h-8 sm:max-h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Soft circular Ice Blue arrow button */}
                <div
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#EBF4FA] group-hover:bg-[#42A0E7] flex items-center justify-center text-[#42A0E7] group-hover:text-white transition-all duration-200 flex-shrink-0"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </div>

              {/* Bottom text: Brand Name + Model Subtitle */}
              <div className="flex flex-col">
                <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-[#172337] tracking-tight group-hover:text-[#172337] mb-0.5">
                  {brand.name}
                </h3>
                <p className="text-[12px] sm:text-[12.5px] text-[#64748B] font-medium leading-tight">
                  {brand.sublabel}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* ============================================================== */}
        {/* BOTTOM CONVERSION AREA: Centered Primary CTA & Support Note    */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center text-center">
          <button
            type="button"
            onClick={onOpenQuote}
            className="group inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172337] text-white text-[15px] sm:text-[16px] font-bold hover:bg-[#1E2E48] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172337] mb-3.5 sm:mb-4"
          >
            <span>Get My Quote</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <p className="text-[13px] sm:text-[13.5px] text-[#64748B] font-medium">
            Can&apos;t find your brand?{" "}
            <Link
              href="/help"
              className="text-[#42A0E7] hover:text-[#2582C9] font-semibold underline underline-offset-2 transition-colors duration-200"
            >
              Contact us
            </Link>{" "}
            and we&apos;ll help.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ChooseYourBrandSection;
