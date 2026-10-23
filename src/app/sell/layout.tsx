import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell Your Used Laptop, Desktop or Parts in Hyderabad | Laptop Becho",
  description:
    "Get an instant condition-based quote for your used laptop, desktop, RAM, SSD or HDD in Hyderabad. Free doorstep pickup and instant cash/UPI payment.",
  alternates: {
    canonical: "https://laptopbecho.in/sell",
  },
  openGraph: {
    title: "Sell Used Laptop & Computer in Hyderabad | Laptop Becho",
    description:
      "Instant valuation, free doorstep inspection and spot payment across Hyderabad. Transparent, fair and safe.",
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
