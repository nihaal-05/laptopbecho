"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export interface DeviceCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imgWidth: number;
  imgHeight: number;
  href: string;
}

interface DeviceCategoryCardProps {
  category: DeviceCategoryItem;
}

export function DeviceCategoryCard({ category }: DeviceCategoryCardProps) {
  return (
    <Link
      href={category.href}
      className="group relative bg-white rounded-2xl border border-[#E3EDF7] p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#A0CBEB] hover:shadow-[0_8px_25px_rgba(23,35,55,0.06)] cursor-pointer"
      aria-label={`Sell your ${category.title} - ${category.description}`}
    >
      {/* Device Photography Container */}
      <div className="relative w-full h-28 sm:h-32 bg-[#F6F9FC] rounded-xl border border-[#E3EDF7]/50 flex items-center justify-center p-3 mb-4 overflow-hidden">
        <Image
          src={category.image}
          alt={`${category.title} - ${category.description}`}
          width={category.imgWidth}
          height={category.imgHeight}
          className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Card Footer: Title, Description, and Circular Arrow Button */}
      <div className="flex items-center justify-between gap-2 mt-auto">
        <div className="min-w-0">
          <h3 className="text-base sm:text-[17px] font-[900] text-[#172337] tracking-tight leading-snug group-hover:text-[#1880E6] transition-colors">
            {category.title}
          </h3>
          <p className="text-xs sm:text-[12.5px] text-[#55657B] font-medium mt-0.5 truncate">
            {category.description}
          </p>
        </div>

        {/* Circular Action Arrow */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#D0E4FA] text-[#1880E6] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:border-[#1880E6] group-hover:bg-[#1880E6] group-hover:text-white">
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
