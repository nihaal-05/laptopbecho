import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#172337",
};

export const metadata: Metadata = {
  title: "Laptop Becho | Sell Your Used Laptop in Hyderabad - Purana Laptop? Becho Smart",
  description:
    "Sell your used laptop, desktop, RAM, SSD, or HDD in Hyderabad. Get an instant quote based on condition with free doorstep pickup and immediate cash payment. Transparent, trustworthy Indian consumer-tech.",
  keywords: [
    "sell used laptop hyderabad",
    "laptop becho",
    "sell old laptop",
    "sell desktop hyderabad",
    "sell computer parts",
    "sell ram ssd hdd hyderabad",
    "cash for laptops hyderabad",
  ],
  metadataBase: new URL("https://laptopbecho.in"),
  alternates: {
    canonical: "https://laptopbecho.in",
  },
  openGraph: {
    title: "Laptop Becho | Sell Your Used Laptop in Hyderabad",
    description: "Purana laptop? Becho smart. Instant quote, doorstep inspection & spot payment in Hyderabad.",
    url: "https://laptopbecho.in",
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#F8FAFD] text-[#172337] antialiased">
        {children}
      </body>
    </html>
  );
}
