import { NextRequest, NextResponse } from "next/server";
import {
  listDeviceEnquiries,
  getDeviceEnquiryByReference,
  updateDeviceEnquiryStatus,
  DeviceEnquiryRecord,
} from "@/lib/db";

// Helper to authenticate admin requests
function authenticateAdmin(request: NextRequest): boolean {
  const adminSecret = process.env.ADMIN_SECRET_KEY;
  if (!adminSecret) {
    // If not configured, block access to prevent exposure
    return false;
  }

  const authHeader = request.headers.get("authorization");
  const apiKeyHeader = request.headers.get("x-admin-key");

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7);
    return token === adminSecret;
  }

  if (apiKeyHeader) {
    return apiKeyHeader === adminSecret;
  }

  return false;
}

/**
 * GET /api/admin/enquiries - List or retrieve enquiries with filters
 */
export async function GET(request: NextRequest) {
  if (!authenticateAdmin(request)) {
    return NextResponse.json(
      {
        error: "Unauthorized. Valid administrative credentials (ADMIN_SECRET_KEY) are required.",
      },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const ref = searchParams.get("ref") || searchParams.get("reference");

  // Single enquiry retrieval
  if (ref) {
    const enquiry = getDeviceEnquiryByReference(ref);
    if (!enquiry) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, enquiry }, { status: 200 });
  }

  // Filtered listing
  const status = searchParams.get("status") || undefined;
  const deviceType = searchParams.get("device_type") || undefined;
  const limit = parseInt(searchParams.get("limit") || "50", 10);
  const offset = parseInt(searchParams.get("offset") || "0", 10);

  const { enquiries, total } = listDeviceEnquiries({
    status,
    device_type: deviceType,
    limit,
    offset,
  });

  return NextResponse.json(
    {
      success: true,
      total,
      limit,
      offset,
      enquiries,
    },
    { status: 200 }
  );
}

/**
 * PATCH /api/admin/enquiries - Update enquiry status
 */
export async function PATCH(request: NextRequest) {
  if (!authenticateAdmin(request)) {
    return NextResponse.json(
      {
        error: "Unauthorized. Valid administrative credentials (ADMIN_SECRET_KEY) are required.",
      },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const reference_code = body?.reference_code || body?.reference;
    const status = body?.status;

    if (!reference_code || !status) {
      return NextResponse.json(
        { error: "Missing required reference_code or status." },
        { status: 400 }
      );
    }

    const validStatuses: DeviceEnquiryRecord["status"][] = [
      "submitted",
      "under_review",
      "clarification_required",
      "contacted",
      "offer_discussed",
      "completed",
      "closed",
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${validStatuses.join(", ")}` },
        { status: 400 }
      );
    }

    const updated = updateDeviceEnquiryStatus(reference_code, status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found or could not be updated." }, { status: 404 });
    }

    return NextResponse.json(
      {
        success: true,
        message: `Status updated to '${status}' for reference ${reference_code}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Admin API] Error updating enquiry status:", error);
    return NextResponse.json({ error: "Failed to update enquiry status." }, { status: 500 });
  }
}
