import { DeviceEnquiryRecord, recordNotificationJob, updateNotificationStatus } from "./db";

export interface WhatsAppNotificationResult {
  success: boolean;
  messageId?: string;
  status: "sent" | "delivered" | "failed" | "pending_configuration";
  error?: string;
  recipient: string;
}

/**
 * Format structured business notification text tailored per device category (Prompt Section 09)
 */
export function formatBusinessNotificationText(enquiry: DeviceEnquiryRecord): string {
  const category = enquiry.device_type.toUpperCase();

  // Parse specifications JSON
  let specsObj: Record<string, any> = {};
  try {
    const raw = enquiry.specifications_json || enquiry.specifications || "{}";
    specsObj = typeof raw === "string" ? JSON.parse(raw) : raw;
    // Handle nested format if present: { laptop: { ... } } or flat
    if (specsObj[enquiry.device_type]) {
      specsObj = specsObj[enquiry.device_type];
    }
  } catch {
    specsObj = {};
  }

  // Build device-specific specifications lines
  const specLines: string[] = [];

  if (category === "LAPTOP") {
    if (specsObj.processor) specLines.push(`Processor: ${specsObj.processor}`);
    if (specsObj.ram) specLines.push(`RAM: ${specsObj.ram}`);
    if (specsObj.storage) specLines.push(`Storage: ${specsObj.storage}`);
    if (specsObj.graphics) specLines.push(`Graphics: ${specsObj.graphics}`);
    if (specsObj.screenSize) specLines.push(`Screen Size: ${specsObj.screenSize}`);
    if (specsObj.year) specLines.push(`Year / Generation: ${specsObj.year}`);
  } else if (category === "DESKTOP") {
    if (specsObj.desktopType) specLines.push(`Desktop Type: ${specsObj.desktopType}`);
    if (specsObj.processor) specLines.push(`Processor: ${specsObj.processor}`);
    if (specsObj.ram) specLines.push(`RAM: ${specsObj.ram}`);
    if (specsObj.storage) specLines.push(`Storage: ${specsObj.storage}`);
    if (specsObj.graphics) specLines.push(`Graphics: ${specsObj.graphics}`);
  } else if (category === "RAM") {
    if (specsObj.ramType) specLines.push(`RAM Type: ${specsObj.ramType}`);
    if (specsObj.capacity) specLines.push(`Capacity: ${specsObj.capacity}`);
    if (specsObj.frequency) specLines.push(`Frequency: ${specsObj.frequency}`);
    if (specsObj.formFactor) specLines.push(`Form Factor: ${specsObj.formFactor}`);
  } else if (category === "SSD") {
    if (specsObj.ssdType) specLines.push(`SSD Type: ${specsObj.ssdType}`);
    if (specsObj.capacity) specLines.push(`Capacity: ${specsObj.capacity}`);
    if (specsObj.formFactor) specLines.push(`Form Factor: ${specsObj.formFactor}`);
    if (specsObj.healthStatus) specLines.push(`Reported Health: ${specsObj.healthStatus}`);
  } else if (category === "HDD") {
    if (specsObj.capacity) specLines.push(`Capacity: ${specsObj.capacity}`);
    if (specsObj.formFactor) specLines.push(`Form Factor: ${specsObj.formFactor}`);
    if (specsObj.rpm) specLines.push(`RPM: ${specsObj.rpm}`);
    if (specsObj.healthStatus) specLines.push(`Reported Health: ${specsObj.healthStatus}`);
  }

  // Fallback for custom or unparsed specifications
  if (specLines.length === 0 && Object.keys(specsObj).length > 0) {
    const summaryParts = Object.entries(specsObj)
      .filter(([_, v]) => typeof v === "string" && v.trim().length > 0)
      .map(([k, v]) => `${k}: ${v}`);
    if (summaryParts.length > 0) {
      specLines.push(`Details: ${summaryParts.join(", ")}`);
    }
  }

  // Format date in Indian Standard Time (IST)
  const submittedAtFormatted = new Date(enquiry.created_at).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const conditionText = enquiry.cosmetic_condition || enquiry.device_condition || "Good";
  const workingText = enquiry.working_status || "Working";
  const issuesText = enquiry.issues_description || enquiry.issue_description || "None reported";
  const notesText = enquiry.additional_notes || "None";
  const locality = enquiry.hyderabad_locality || enquiry.locality || "Hyderabad";

  return (
    `*NEW LAPTOP BECHO ENQUIRY*\n` +
    `Reference: ${enquiry.reference_code}\n\n` +
    `*CUSTOMER DETAILS*\n` +
    `Name: ${enquiry.customer_name}\n` +
    `Phone: ${enquiry.customer_phone}\n` +
    `Area: ${locality}\n` +
    `Contact Preference: ${enquiry.contact_preference === "whatsapp" ? "WhatsApp" : "Phone Call"}\n` +
    (enquiry.customer_email ? `Email: ${enquiry.customer_email}\n` : "") +
    `\n*DEVICE DETAILS*\n` +
    `Category: ${category}\n` +
    `Brand: ${enquiry.manufacturer}\n` +
    `Model: ${enquiry.model}\n` +
    (specLines.length > 0 ? `${specLines.join("\n")}\n` : "") +
    `\n*DEVICE CONDITION*\n` +
    `Working Status: ${workingText}\n` +
    `Physical Condition: ${conditionText}\n` +
    `Reported Issues: ${issuesText}\n` +
    `Additional Notes: ${notesText}\n` +
    `\n*SUBMISSION*\n` +
    `Submitted At: ${submittedAtFormatted} IST\n` +
    `Reference: ${enquiry.reference_code}\n` +
    `Status: Submitted\n\n` +
    `_Action: Open Laptop Becho Operations to review complete specifications._`
  );
}

/**
 * Dispatch official WhatsApp Business notification to the authorized Laptop Becho administrative desk
 * Destination: +91 97634 36459 (Normalized: 919763436459)
 */
export async function sendBusinessEnquiryNotification(
  enquiry: DeviceEnquiryRecord
): Promise<WhatsAppNotificationResult> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const adminRecipient = (process.env.WHATSAPP_ADMIN_RECIPIENT || "919763436459").replace(
    /\D/g,
    ""
  );

  const messageText = formatBusinessNotificationText(enquiry);

  // 1. Durably record the job in the notification_deliveries table
  const isConfigured = Boolean(token && phoneNumberId);
  const jobId = recordNotificationJob({
    enquiry_id: enquiry.id,
    reference_code: enquiry.reference_code,
    channel: "whatsapp",
    recipient: adminRecipient,
    payload: messageText,
    status: isConfigured ? "pending" : "pending_configuration",
    error_message: isConfigured
      ? undefined
      : "WhatsApp Cloud API credentials (WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID) not configured.",
  });

  // 2. If credentials are not set, preserve job as pending_configuration and return gracefully
  if (!isConfigured) {
    console.info(
      `[WhatsApp Service] Enquiry ${enquiry.reference_code} recorded in database. Outbox job #${jobId} logged as pending_configuration.`
    );
    return {
      success: false,
      status: "pending_configuration",
      error: "WhatsApp Cloud API credentials not configured in environment.",
      recipient: adminRecipient,
    };
  }

  // 3. Dispatch to official WhatsApp Cloud API (Graph API v21.0)
  try {
    const url = `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: adminRecipient,
        type: "text",
        text: {
          preview_url: false,
          body: messageText,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMsg =
        data?.error?.message || `HTTP ${response.status}: Failed to deliver message to WhatsApp`;
      updateNotificationStatus(jobId, "failed", { error_message: errorMsg });
      console.error(
        `[WhatsApp Service] Meta API rejected message for ${enquiry.reference_code}:`,
        errorMsg
      );
      return {
        success: false,
        status: "failed",
        error: errorMsg,
        recipient: adminRecipient,
      };
    }

    const messageId = data?.messages?.[0]?.id;
    updateNotificationStatus(jobId, "sent", { provider_message_id: messageId });
    console.info(
      `[WhatsApp Service] Successfully dispatched enquiry ${enquiry.reference_code} to +${adminRecipient}. Message ID: ${messageId}`
    );

    return {
      success: true,
      status: "sent",
      messageId,
      recipient: adminRecipient,
    };
  } catch (err: any) {
    const errorMsg = err?.message || "Network exception during WhatsApp API dispatch";
    updateNotificationStatus(jobId, "failed", { error_message: errorMsg });
    console.error(
      `[WhatsApp Service] Network exception dispatching ${enquiry.reference_code}:`,
      errorMsg
    );
    return {
      success: false,
      status: "failed",
      error: errorMsg,
      recipient: adminRecipient,
    };
  }
}
