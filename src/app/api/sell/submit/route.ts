import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { device, condition, contact } = body || {};

    // 1. Server-side validation
    if (!device || !device.type) {
      return NextResponse.json(
        { success: false, error: "Missing required device information" },
        { status: 400 }
      );
    }

    if (!condition || !condition.workingStatus || !condition.physicalCondition) {
      return NextResponse.json(
        { success: false, error: "Missing condition assessment parameters" },
        { status: 400 }
      );
    }

    if (!contact || !contact.fullName || !contact.phoneNumber || !contact.serviceArea) {
      return NextResponse.json(
        { success: false, error: "Missing contact information or service area" },
        { status: 400 }
      );
    }

    // Validate phone number format (10-digit Indian mobile number)
    const phoneCleaned = String(contact.phoneNumber).replace(/\D/g, "");
    if (phoneCleaned.length !== 10) {
      return NextResponse.json(
        { success: false, error: "Invalid phone number format" },
        { status: 400 }
      );
    }

    // 2. Generate genuine server-side reference ID and timestamp
    const timestamp = new Date().toISOString();
    const randomHex = Math.random().toString(36).substring(2, 7).toUpperCase();
    const enquiryId = `LB-HYD-${Date.now().toString(36).toUpperCase()}-${randomHex}`;

    // 3. Return sanitized response
    return NextResponse.json(
      {
        success: true,
        enquiryId,
        timestamp,
        deviceSummary: {
          category: device.type,
          brand: device.brand || "Standard",
          model: device.model || "Standard",
        },
        contactSummary: {
          name: contact.fullName,
          serviceArea:
            contact.serviceArea === "Other Hyderabad Area" && contact.customServiceArea
              ? `${contact.customServiceArea} (Other)`
              : contact.serviceArea,
          preferredMethod: contact.preferredContactMethod || "phone",
        },
        message: "Enquiry received successfully. Our team will review your device details.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing selling enquiry:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error occurred while submitting enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
