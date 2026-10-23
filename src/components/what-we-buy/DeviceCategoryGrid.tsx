"use client";

import React from "react";
import { DeviceCategoryCard, DeviceCategoryItem } from "./DeviceCategoryCard";

export const WHAT_WE_BUY_CATEGORIES: DeviceCategoryItem[] = [
  {
    id: "laptop",
    title: "Laptop",
    description: "Apple, Dell, HP & more",
    image: "/images/sell-card-laptop.png",
    imgWidth: 120,
    imgHeight: 85,
    href: "/sell?device=laptop",
  },
  {
    id: "desktop",
    title: "Desktop",
    description: "PCs & workstations",
    image: "/images/sell-card-desktop.png",
    imgWidth: 130,
    imgHeight: 100,
    href: "/sell?device=desktop",
  },
  {
    id: "ram",
    title: "RAM",
    description: "DDR3 / DDR4 / DDR5",
    image: "/images/sell-card-ram.png",
    imgWidth: 135,
    imgHeight: 85,
    href: "/sell?device=ram",
  },
  {
    id: "ssd",
    title: "SSD",
    description: "SATA / NVMe drives",
    image: "/images/sell-card-ssd.png",
    imgWidth: 135,
    imgHeight: 95,
    href: "/sell?device=ssd",
  },
  {
    id: "hdd",
    title: "HDD",
    description: "Internal & external",
    image: "/images/sell-card-hdd.png",
    imgWidth: 125,
    imgHeight: 105,
    href: "/sell?device=hdd",
  },
];

export function DeviceCategoryGrid() {
  return (
    <section id="categories" aria-label="Device Categories We Buy" className="w-full mb-12 sm:mb-14 scroll-mt-8">
      {/* 5-Column Grid on Desktop, 2/3 on Tablet, 1/2 on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {WHAT_WE_BUY_CATEGORIES.map((category) => (
          <DeviceCategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
