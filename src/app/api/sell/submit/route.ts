import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { insertDeviceEnquiry, getDeviceEnquiryByReference, DeviceEnquiryRecord } from "@/lib/db";
import { sendBusinessEnquiryNotification } from "@/lib/whatsapp";

// Sanitize string inputs to prevent XSS and control characters
function sanitize(str: unknown): string {
  if (typeof str !== "string") return "";
  return str.trim().replace(/[<>]/g, "");
}

export async function POST(request: NextRequest) {
  try {
    // 1. IP Rate Limiting: 12 submissions per 10 minutes per IP
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const rateLimit = checkRateLimit(`submit_${ip}`, 12, 600000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a few moments before submitting again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((rateLimit.resetTime - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    const body = await request.json();
    const { device, condition, contact } = body || {};

    // 2. Server-side validation
    if (!device || !device.type) {
      return NextResponse.json(
        { success: false, error: "Missing required device category." },
        { status: 400 }
      );
    }

    const validDeviceTypes = ["laptop", "desktop", "ram", "ssd", "hdd"];
    const sanitizedDeviceType = sanitize(device.type).toLowerCase();
    if (!validDeviceTypes.includes(sanitizedDeviceType)) {
      return NextResponse.json(
        { success: false, error: "Invalid device category specified." },
        { status: 400 }
      );
    }

    if (!condition || !condition.workingStatus || !condition.physicalCondition) {
      return NextResponse.json(
        { success: false, error: "Missing condition assessment parameters." },
        { status: 400 }
      );
    }

    if (!contact || !contact.fullName || !contact.phoneNumber || !contact.serviceArea) {
      return NextResponse.json(
        { success: false, error: "Missing contact information or Hyderabad service area." },
        { status: 400 }
      );
    }

    // Validate phone number format (10-digit Indian mobile number)
    const phoneCleaned = String(contact.phoneNumber).replace(/\D/g, "");
    if (phoneCleaned.length !== 10 || !/^[6-9]\d{9}$/.test(phoneCleaned)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    // Optional email validation
    const emailSanitized = sanitize(contact.email);
    if (emailSanitized && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailSanitized)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format provided." },
        { status: 400 }
      );
    }

    // 3. Assemble sanitized enquiry data model
    const sanitizedName = sanitize(contact.fullName);
    const sanitizedBrand = sanitize(device.brand || "Standard");
    const sanitizedModel = sanitize(device.model || "Standard");
    const sanitizedLocality =
      contact.serviceArea === "Other Hyderabad Area" && contact.customServiceArea
        ? `${sanitize(contact.customServiceArea)} (Other)`
        : sanitize(contact.serviceArea);

    const issueDesc = [
      Array.isArray(condition.reportedIssues) && condition.reportedIssues.length > 0
        ? `Issues: ${condition.reportedIssues.join(", ")}`
        : "",
      condition.additionalNotes ? `Notes: ${sanitize(condition.additionalNotes)}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    // 4. Persist enquiry into SQLite database
    const { id, reference_code } = insertDeviceEnquiry({
      device_type: sanitizedDeviceType,
      manufacturer: sanitizedBrand,
      model: sanitizedModel,
      specifications: device.specs || {},
      device_condition: sanitize(condition.physicalCondition),
      working_status: sanitize(condition.workingStatus),
      issue_description: issueDesc,
      locality: sanitizedLocality,
      customer_name: sanitizedName,
      customer_phone: phoneCleaned,
      customer_email: emailSanitized || undefined,
      contact_preference: sanitize(contact.preferredContactMethod || "phone"),
      consent_record: true,
    });

    const timestamp = new Date().toISOString();

    // 5. Retrieve saved record for notification dispatch
    const savedRecord = getDeviceEnquiryByReference(reference_code);
    if (savedRecord) {
      // Dispatch WhatsApp Business notification (non-blocking for customer response)
      sendBusinessEnquiryNotification(savedRecord).catch((err) => {
        console.error(`[Submit API] WhatsApp notification dispatch caught error:`, err);
      });
    }

    // 6. Return verified response with reference code
    return NextResponse.json(
      {
        success: true,
        enquiryId: reference_code,
        timestamp,
        deviceSummary: {
          category: sanitizedDeviceType,
          brand: sanitizedBrand,
          model: sanitizedModel,
        },
        contactSummary: {
          name: sanitizedName,
          serviceArea: sanitizedLocality,
          preferredMethod: sanitize(contact.preferredContactMethod || "phone"),
        },
        message:
          "Enquiry received and securely recorded. Our Hyderabad evaluation desk will review your device specifications.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing selling enquiry:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error occurred while processing your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
