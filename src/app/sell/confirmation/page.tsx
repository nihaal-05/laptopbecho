import { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PremiumFooter } from "@/components/PremiumFooter";
import { EnquiryConfirmation } from "@/components/sell/confirmation/EnquiryConfirmation";

export const metadata: Metadata = {
  title: "Enquiry Submitted | Laptop Becho",
  description: "Your selling enquiry has been submitted successfully to Laptop Becho.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SellConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#42A0E7]/20 selection:text-[#172337]">
      <Navbar />
      <main className="flex-1 w-full">
        <EnquiryConfirmation />
      </main>
      <PremiumFooter />
    </div>
  );
}
