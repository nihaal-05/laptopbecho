import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell Your Old Laptop in Hyderabad | Laptop Becho",
  description:
    "Request an offer to sell your used laptop, desktop PC, RAM, SSD or HDD in Hyderabad. Complete our 4-step quotation enquiry with instant WhatsApp or call support.",
  alternates: {
    canonical: "https://laptopbecho.in/sell",
  },
  openGraph: {
    title: "Sell Your Old Laptop in Hyderabad | Laptop Becho",
    description:
      "Request an offer to sell your used laptop, desktop PC, RAM, SSD or HDD in Hyderabad. Complete our 4-step quotation enquiry with instant WhatsApp or call support.",
    url: "https://laptopbecho.in/sell",
    siteName: "Laptop Becho",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Your Old Laptop in Hyderabad | Laptop Becho",
    description:
      "Request an offer to sell your used laptop, desktop PC, RAM, SSD or HDD in Hyderabad. Complete our 4-step quotation enquiry with instant WhatsApp or call support.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://laptopbecho.in",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Sell Yours",
      item: "https://laptopbecho.in/sell",
    },
  ],
};

export default function SellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
