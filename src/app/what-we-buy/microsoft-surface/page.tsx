import React from "react";
import type { Metadata } from "next";
import { BrandLandingPage } from "@/components/brands/BrandLandingPage";
import { getBrandConfig } from "@/data/brandsData";

const brand = getBrandConfig("microsoft");

export const metadata: Metadata = {
  title: brand.seoTitle,
  description: brand.seoDesc,
  alternates: {
    canonical: `https://laptopbecho.in${brand.canonical}`,
  },
  openGraph: {
    title: brand.seoTitle,
    description: brand.seoDesc,
    url: `https://laptopbecho.in${brand.canonical}`,
    siteName: "Laptop Becho",
    type: "website",
  },
};

export default function MicrosoftSurfacePage() {
  return <BrandLandingPage brand={brand} />;
}
