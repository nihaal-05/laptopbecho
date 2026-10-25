import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell Your Used Laptop, Desktop or Parts in Hyderabad | Laptop Becho",
  description:
    "Share details about your used laptop, desktop, RAM, SSD or HDD in Hyderabad and request an evaluation from Laptop Becho.",
  alternates: {
    canonical: "https://laptopbecho.in/sell",
  },
  openGraph: {
    title: "Sell Used Laptop & Computer in Hyderabad | Laptop Becho",
    description:
      "Tell us about your device model, specifications and condition to request a valuation across Hyderabad.",
    url: "https://laptopbecho.in/sell",
  },
};

export default function SellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
