import React from "react";
import type { Metadata } from "next";
import { BrandLandingPage } from "@/components/brands/BrandLandingPage";
import { getBrandConfig } from "@/data/brandsData";

const brand = getBrandConfig("msi");

export const metadata: Metadata = {
  title: brand.seoTitle,
  description: brand.seoDesc,
  alternates: {
    canonical: brand.canonical,
  },
  openGraph: {
    title: brand.seoTitle,
    description: brand.seoDesc,
    url: brand.canonical,
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seoTitle,
    description: brand.seoDesc,
  },
};

export default function MsiLaptopsPage() {
  return <BrandLandingPage brand={brand} />;
}
