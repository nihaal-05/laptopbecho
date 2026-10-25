import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GlobalWhatsAppButton } from "@/components/GlobalWhatsAppButton";
import { PageTransition } from "@/components/PageTransition";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#172337",
};

export const metadata: Metadata = {
  title: "Sell Used Laptop in Hyderabad | Laptop Becho",
  description:
    "Sell your old laptop, desktop or computer components in Hyderabad. Share your device details with Laptop Becho to request an offer based on its condition.",
  keywords: [
    "sell used laptop hyderabad",
    "laptop becho",
    "sell old laptop in hyderabad",
    "used laptop buyers hyderabad",
    "sell my laptop in hyderabad",
    "old laptop buyers in hyderabad",
    "second hand laptop buyers hyderabad",
    "laptop resale hyderabad",
    "sell desktop hyderabad",
    "sell used ram ssd hdd hyderabad",
  ],
  metadataBase: new URL("https://laptopbecho.in"),
  alternates: {
    canonical: "https://laptopbecho.in",
  },
  openGraph: {
    title: "Sell Used Laptop in Hyderabad | Laptop Becho",
    description:
      "Sell your old laptop, desktop or computer components in Hyderabad. Share your device details with Laptop Becho to request an offer based on its condition.",
    url: "https://laptopbecho.in",
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Used Laptop in Hyderabad | Laptop Becho",
    description:
      "Sell your old laptop, desktop or computer components in Hyderabad. Share your device details with Laptop Becho to request an offer based on its condition.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
        <PageTransition>{children}</PageTransition>
        <GlobalWhatsAppButton />
      </body>
    </html>
  );
}
