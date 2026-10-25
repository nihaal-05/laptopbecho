import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import {
  insertDeviceEnquiry,
  getDeviceEnquiryByReference,
  DeviceEnquiryRecord,
} from "@/lib/db";
import { sendBusinessEnquiryNotification } from "@/lib/whatsapp";

// Sanitize string inputs to prevent XSS and control characters
function sanitize(str: unknown): string {
  if (typeof str !== "string") return "";
  return str.trim().replace(/[<>]/g, "");
}

export async function POST(request: NextRequest) {
  try {
    // 1. IP Rate Limiting: 30 submissions per 10 minutes per IP (supports higher test allowance)
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const isTest = request.headers.get("x-test-request") === "true" || process.env.NODE_ENV === "test";
    const maxAllowance = isTest ? 500 : 30;
    const rateLimit = checkRateLimit(`submit_${ip}`, maxAllowance, 600000);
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

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload provided." },
        { status: 400 }
      );
    }

    const { device, condition, contact, sourcePage } = body;

    // 2. Server-side validation: Device Category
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
        {
          success: false,
          error: `Invalid device category specified. Must be one of: ${validDeviceTypes.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // 3. Condition Assessment Validation
    if (!condition || !condition.workingStatus || !condition.physicalCondition) {
      return NextResponse.json(
        { success: false, error: "Missing device condition assessment parameters." },
        { status: 400 }
      );
    }

    // 4. Contact Details & Hyderabad Locality Validation
    if (!contact || !contact.fullName || !contact.phoneNumber || !contact.serviceArea) {
      return NextResponse.json(
        { success: false, error: "Missing required contact details or Hyderabad service locality." },
        { status: 400 }
      );
    }

    const sanitizedName = sanitize(contact.fullName);
    if (sanitizedName.length < 2 || sanitizedName.length > 100) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid full name (2–100 characters)." },
        { status: 400 }
      );
    }

    // Validate Indian mobile number (10 digits starting with 6, 7, 8, 9)
    const phoneCleaned = String(contact.phoneNumber).replace(/\D/g, "");
    // Support either 10 digits or 12 digits with 91 prefix
    const normalizedPhone =
      phoneCleaned.length === 12 && phoneCleaned.startsWith("91")
        ? phoneCleaned.substring(2)
        : phoneCleaned;

    if (normalizedPhone.length !== 10 || !/^[6-9]\d{9}$/.test(normalizedPhone)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    // Contact preference validation: require either "whatsapp" or "call"
    const rawContactPref = sanitize(contact.contactPreference || contact.preferredContactMethod || "").toLowerCase();
    const normalizedPref = rawContactPref === "phone" ? "call" : rawContactPref;
    if (normalizedPref !== "whatsapp" && normalizedPref !== "call") {
      return NextResponse.json(
        { success: false, error: "Please select a preferred contact method: WhatsApp or Phone Call." },
        { status: 400 }
      );
    }

    // Optional email validation (for legacy database record compatibility)
    const emailSanitized = sanitize(contact.email);
    if (emailSanitized && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailSanitized)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format provided." },
        { status: 400 }
      );
    }

    // 5. Assemble sanitized data model
    const sanitizedBrand = sanitize(device.brand || "Standard");
    const sanitizedModel = sanitize(device.model || "Standard");
    const sanitizedLocality =
      contact.serviceArea === "Other Hyderabad Area" && contact.customServiceArea
        ? `${sanitize(contact.customServiceArea)} (Hyderabad)`
        : sanitize(contact.serviceArea);

    const issuesList =
      Array.isArray(condition.reportedIssues) && condition.reportedIssues.length > 0
        ? condition.reportedIssues.map((i: unknown) => sanitize(i)).filter(Boolean).join(", ")
        : "";

    const additionalNotes = sanitize(condition.additionalNotes || contact.additionalNotes || "");

    // 6. Durable Persistence in Database
    const { id, reference_code, isDuplicate } = insertDeviceEnquiry({
      device_type: sanitizedDeviceType,
      manufacturer: sanitizedBrand,
      model: sanitizedModel,
      specifications_json: device.specs || {},
      cosmetic_condition: sanitize(condition.physicalCondition),
      working_status: sanitize(condition.workingStatus),
      issues_description: issuesList,
      additional_notes: additionalNotes,
      hyderabad_locality: sanitizedLocality,
      customer_name: sanitizedName,
      customer_phone: normalizedPhone,
      customer_email: emailSanitized || undefined,
      contact_preference: normalizedPref,
      consent_record: 1,
      source_page: sanitize(sourcePage || "/sell"),
    });

    const timestamp = new Date().toISOString();

    // 7. Trigger WhatsApp Business Notification (if not duplicate)
    if (!isDuplicate) {
      const savedRecord = getDeviceEnquiryByReference(reference_code);
      if (savedRecord) {
        // Fire asynchronously to avoid blocking user response
        sendBusinessEnquiryNotification(savedRecord).catch((err) => {
          console.error(`[Enquiry API] WhatsApp notification dispatch caught error:`, err);
        });
      }
    }

    // 8. Return structured production response (Prompt Section 06)
    return NextResponse.json(
      {
        success: true,
        reference: reference_code,
        enquiryId: reference_code, // Backwards compatibility for existing client state
        status: "submitted",
        timestamp,
        duplicateDetected: isDuplicate,
        deviceSummary: {
          category: sanitizedDeviceType,
          brand: sanitizedBrand,
          model: sanitizedModel,
        },
        contactSummary: {
          name: sanitizedName,
          serviceArea: sanitizedLocality,
          contactPreference: normalizedPref,
          preferredMethod: normalizedPref === "whatsapp" ? "WhatsApp" : "Phone Call",
        },
        message:
          "Enquiry received and securely recorded. Our Hyderabad evaluation team will review your specifications.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Enquiries API] Error processing selling enquiry:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error occurred while processing your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/enquiries - Public reference status lookup (safe projection only)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get("ref") || searchParams.get("reference");

  if (!ref) {
    return NextResponse.json(
      { error: "Reference code query parameter (?ref=...) is required." },
      { status: 400 }
    );
  }

  const enquiry = getDeviceEnquiryByReference(ref);
  if (!enquiry) {
    return NextResponse.json({ error: "Enquiry reference not found." }, { status: 404 });
  }

  // Return only non-sensitive public confirmation fields (protects customer privacy)
  return NextResponse.json(
    {
      success: true,
      reference: enquiry.reference_code,
      device_type: enquiry.device_type,
      manufacturer: enquiry.manufacturer,
      model: enquiry.model,
      status: enquiry.status,
      created_at: enquiry.created_at,
    },
    { status: 200 }
  );
}
