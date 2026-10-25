import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GlobalWhatsAppButton } from "@/components/GlobalWhatsAppButton";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#172337",
};

export const metadata: Metadata = {
  title: "Sell Used Laptop in Hyderabad | Laptop Becho",
  description:
    "Looking to sell your old laptop, desktop or computer components in Hyderabad? Share your device details with Laptop Becho and request an offer.",
  keywords: [
    "sell used laptop hyderabad",
    "laptop becho",
    "sell old laptop in hyderabad",
    "used laptop buyers hyderabad",
    "sell desktop hyderabad",
    "sell used ram ssd hdd hyderabad",
    "old laptop buyers hyderabad",
  ],
  metadataBase: new URL("https://laptopbecho.in"),
  alternates: {
    canonical: "https://laptopbecho.in",
  },
  openGraph: {
    title: "Sell Used Laptop in Hyderabad | Laptop Becho",
    description:
      "Purana Laptop? Becho Smart. Looking to sell your old laptop, desktop or computer components in Hyderabad? Share your device details with Laptop Becho and request an offer.",
    url: "https://laptopbecho.in",
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Laptop Becho",
  url: "https://laptopbecho.in",
  slogan: "Purana Laptop? Becho Smart.",
  description:
    "Helping customers across Hyderabad enquire about selling used laptops, desktop computers, RAM, SSD, and HDD.",
  telephone: "+91-97634-36459",
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-97634-36459",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Telugu"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFD] text-[#172337] antialiased relative">
        {children}
        <GlobalWhatsAppButton />
      </body>
    </html>
  );
}
