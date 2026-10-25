import { DeviceEnquiryRecord, recordNotificationJob, updateNotificationStatus } from "./db";

export interface WhatsAppNotificationResult {
  success: boolean;
  messageId?: string;
  status: "delivered" | "failed" | "pending_configuration";
  error?: string;
}

/**
 * Format internal notification message for Laptop Becho operations
 */
export function formatBusinessNotificationText(enquiry: DeviceEnquiryRecord): string {
  let specsSummary = "Standard";
  try {
    const parsed = JSON.parse(enquiry.specifications || "{}");
    const parts: string[] = [];
    if (parsed.processor) parts.push(parsed.processor);
    if (parsed.ram) parts.push(`RAM: ${parsed.ram}`);
    if (parsed.storage) parts.push(`Storage: ${parsed.storage}`);
    if (parsed.capacity) parts.push(`Capacity: ${parsed.capacity}`);
    if (parsed.desktopType) parts.push(parsed.desktopType);
    if (parts.length > 0) specsSummary = parts.join(", ");
  } catch {
    specsSummary = enquiry.specifications || "Standard";
  }

  const dateFormatted = new Date(enquiry.created_at).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    `*NEW LAPTOP BECHO ENQUIRY*\n\n` +
    `*Reference:* ${enquiry.reference_code}\n` +
    `*Device:* ${enquiry.device_type.toUpperCase()}\n` +
    `*Brand:* ${enquiry.manufacturer}\n` +
    `*Model:* ${enquiry.model}\n` +
    `*Specifications:* ${specsSummary}\n` +
    `*Condition:* ${enquiry.device_condition} (${enquiry.working_status})\n` +
    (enquiry.issue_description ? `*Reported Issues:* ${enquiry.issue_description}\n` : "") +
    `\n*CUSTOMER DETAILS*\n` +
    `*Name:* ${enquiry.customer_name}\n` +
    `*Phone:* ${enquiry.customer_phone}\n` +
    (enquiry.customer_email ? `*Email:* ${enquiry.customer_email}\n` : "") +
    `*Locality:* ${enquiry.locality}\n` +
    `*Contact Preference:* ${enquiry.contact_preference}\n` +
    `*Submitted:* ${dateFormatted} IST\n\n` +
    `_Action: Log in to Laptop Becho Operations to review details._`
  );
}

/**
 * Send official WhatsApp Business notification to the authorized business recipient
 */
export async function sendBusinessEnquiryNotification(
  enquiry: DeviceEnquiryRecord
): Promise<WhatsAppNotificationResult> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const adminRecipient = process.env.WHATSAPP_ADMIN_RECIPIENT || "919763436459"; // Official Laptop Becho business number

  const messageText = formatBusinessNotificationText(enquiry);

  // 1. Record job in database
  const jobId = recordNotificationJob({
    enquiry_id: enquiry.id,
    reference_code: enquiry.reference_code,
    channel: "whatsapp",
    recipient: adminRecipient,
    payload: messageText,
    status: token && phoneNumberId ? "pending" : "pending_configuration",
    error_message:
      token && phoneNumberId
        ? undefined
        : "WhatsApp Cloud API credentials (WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID) not configured.",
  });

  // 2. Check if credentials are ready
  if (!token || !phoneNumberId) {
    console.info(
      `[WhatsApp Service] Enquiry ${enquiry.reference_code} saved in DB. WhatsApp credentials not set in environment. Notification job #${jobId} logged as pending_configuration.`
    );
    return {
      success: false,
      status: "pending_configuration",
      error: "WhatsApp API credentials not configured in environment variables.",
    };
  }

  // 3. Dispatch to official WhatsApp Cloud API (Graph API)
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
        to: adminRecipient.replace(/\D/g, ""),
        type: "text",
        text: {
          preview_url: false,
          body: messageText,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMsg = data?.error?.message || `HTTP ${response.status}: Failed to deliver message`;
      updateNotificationStatus(jobId, "failed", errorMsg);
      console.error(`[WhatsApp Service] Delivery error for ${enquiry.reference_code}:`, errorMsg);
      return {
        success: false,
        status: "failed",
        error: errorMsg,
      };
    }

    const messageId = data?.messages?.[0]?.id;
    updateNotificationStatus(jobId, "delivered");
    console.info(
      `[WhatsApp Service] Successfully delivered enquiry ${enquiry.reference_code} to ${adminRecipient}. Message ID: ${messageId}`
    );

    return {
      success: true,
      status: "delivered",
      messageId,
    };
  } catch (err: any) {
    const errorMsg = err?.message || "Network exception during WhatsApp API dispatch";
    updateNotificationStatus(jobId, "failed", errorMsg);
    console.error(`[WhatsApp Service] Network exception for ${enquiry.reference_code}:`, errorMsg);
    return {
      success: false,
      status: "failed",
      error: errorMsg,
    };
  }
}
