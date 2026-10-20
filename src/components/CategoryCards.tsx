"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";

interface CategoryCardsProps {
  onSelectCategory?: (category: string) => void;
}

export function CategoryCards({ onSelectCategory }: CategoryCardsProps) {
  const categories = [
    {
      id: "laptops",
      title: "Laptops",
      subtitle: "All Major Brands",
      image: "/images/cat-laptop.png",
      href: "/what-we-buy/laptops",
      imgWidth: 64,
      imgHeight: 46,
    },
    {
      id: "desktops",
      title: "Desktops",
      subtitle: "Work | Gaming",
      image: "/images/cat-desktop.png",
      href: "/what-we-buy/desktops",
      imgWidth: 44,
      imgHeight: 48,
    },
    {
      id: "ram",
      title: "RAM",
      subtitle: "DDR3 / DDR4 / DDR5",
      image: "/images/cat-ram.png",
      href: "/what-we-buy/ram",
      imgWidth: 54,
      imgHeight: 44,
    },
    {
      id: "ssd",
      title: "SSD",
      subtitle: "SATA / NVMe",
      image: "/images/cat-ssd.png",
      href: "/what-we-buy/ssd",
      imgWidth: 52,
      imgHeight: 44,
    },
    {
      id: "hdd",
      title: "HDD",
      subtitle: "All Capacities",
      image: "/images/cat-hdd.png",
      href: "/what-we-buy/hdd",
      imgWidth: 48,
      imgHeight: 46,
    },
  ];

  return (
    <section className="w-full relative z-20 pt-4 pb-2" aria-label="Device Categories">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              onClick={(e) => {
                if (onSelectCategory) {
                  e.preventDefault();
                  onSelectCategory(cat.id);
                }
              }}
              className="group relative flex items-center justify-between px-3.5 py-3 rounded-2xl bg-[#EEF5FB]/75 hover:bg-white border border-[#DFEBF6] hover:border-[#BFDBFE] hover:shadow-[0_4px_20px_-4px_rgba(23,35,55,0.08)] transition-all duration-200 cursor-pointer overflow-hidden"
            >
              {/* Left: Device Thumbnail */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-11 flex-shrink-0 flex items-center justify-center">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    width={cat.imgWidth}
                    height={cat.imgHeight}
                    className="max-h-10 w-auto object-contain transform group-hover:scale-105 transition-transform duration-200"
                    unoptimized
                  />
                </div>

                {/* Center: Title & Subtitle */}
                <div className="min-w-0 pr-1">
                  <h3 className="text-[14px] font-bold text-[#172337] tracking-tight truncate leading-tight group-hover:text-[#42A0E7] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-[11.5px] font-medium text-[#64748B] truncate mt-0.5">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              {/* Right: Small arrow */}
              <div className="flex-shrink-0 pl-1">
                <ArrowRight className="w-4 h-4 text-[#8C9AA8] group-hover:text-[#172337] group-hover:translate-x-1 transition-all duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
