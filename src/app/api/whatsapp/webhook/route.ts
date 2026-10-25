import { NextRequest, NextResponse } from "next/server";
import { updateLatestWhatsAppNotificationStatus } from "@/lib/db";

/**
 * WhatsApp Cloud API Webhook Verification (GET)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === "subscribe" && token && expectedToken && token === expectedToken) {
    console.info("[WhatsApp Webhook] Verification successful.");
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Verification failed. Invalid or missing token." }, { status: 403 });
}

/**
 * WhatsApp Cloud API Webhook Event Handler (POST)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Verify object structure
    if (body.object === "whatsapp_business_account") {
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      const value = changes?.value;

      // 1. Process delivery statuses (sent, delivered, read, failed)
      if (value?.statuses && Array.isArray(value.statuses)) {
        for (const statusObj of value.statuses) {
          const messageId = statusObj.id;
          const status = statusObj.status; // 'sent' | 'delivered' | 'read' | 'failed'
          const recipientId = statusObj.recipient_id;

          console.info(`[WhatsApp Webhook] Status update: ${messageId} -> ${status} for ${recipientId}`);

          // Update notification record if status is delivered or failed
          if (status === "delivered" || status === "read") {
            updateLatestWhatsAppNotificationStatus("delivered");
          } else if (status === "failed") {
            const errorDetails = statusObj.errors?.[0]?.message || "Delivery failed according to WhatsApp gateway";
            updateLatestWhatsAppNotificationStatus("failed", errorDetails);
          }
        }
      }

      return NextResponse.json({ status: "EVENT_RECEIVED" }, { status: 200 });
    }

    return NextResponse.json({ error: "Unrecognized event object" }, { status: 404 });
  } catch (error) {
    console.error("[WhatsApp Webhook] Error processing event:", error);
    return NextResponse.json({ error: "Internal processing error" }, { status: 500 });
  }
}
