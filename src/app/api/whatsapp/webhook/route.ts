import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import {
  updateNotificationByProviderMessageId,
  updateLatestWhatsAppNotificationStatus,
} from "@/lib/db";

/**
 * WhatsApp Cloud API Webhook Verification (GET)
 * Meta verifies webhook endpoint by passing hub.mode, hub.verify_token, and hub.challenge
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === "subscribe" && token && expectedToken && token === expectedToken) {
    console.info("[WhatsApp Webhook] Verification successful for Meta challenge.");
    return new NextResponse(challenge, { status: 200 });
  }

  // If token is missing or incorrect
  return NextResponse.json(
    { error: "Webhook verification failed. Invalid or missing verify token." },
    { status: 403 }
  );
}

/**
 * WhatsApp Cloud API Webhook Event Handler (POST)
 * Receives delivery receipts and status updates from Meta Graph API
 */
export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const appSecret = process.env.WHATSAPP_APP_SECRET;

    // Optional HMAC-SHA256 Signature verification if app secret is configured
    if (appSecret) {
      const signatureHeader = request.headers.get("x-hub-signature-256");
      if (!signatureHeader || !signatureHeader.startsWith("sha256=")) {
        console.warn("[WhatsApp Webhook] Missing or malformed X-Hub-Signature-256 header.");
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }

      const expectedSig = crypto
        .createHmac("sha256", appSecret)
        .update(rawBody)
        .digest("hex");

      const providedSig = signatureHeader.substring(7);
      if (!crypto.timingSafeEqual(Buffer.from(providedSig), Buffer.from(expectedSig))) {
        console.warn("[WhatsApp Webhook] Signature verification failed.");
        return NextResponse.json({ error: "Signature mismatch" }, { status: 401 });
      }
    }

    const body = JSON.parse(rawBody || "{}");

    // Process WhatsApp Business Account events
    if (body.object === "whatsapp_business_account") {
      const entries = Array.isArray(body.entry) ? body.entry : [];

      for (const entry of entries) {
        const changes = Array.isArray(entry.changes) ? entry.changes : [];

        for (const change of changes) {
          const value = change.value;

          // 1. Process delivery statuses (sent, delivered, read, failed)
          if (value?.statuses && Array.isArray(value.statuses)) {
            for (const statusObj of value.statuses) {
              const messageId = statusObj.id;
              const status = statusObj.status; // 'sent' | 'delivered' | 'read' | 'failed'
              const recipientId = statusObj.recipient_id;

              console.info(
                `[WhatsApp Webhook] Message ${messageId} -> ${status} (Recipient: ${recipientId})`
              );

              if (status === "delivered" || status === "read") {
                const updated = updateNotificationByProviderMessageId(messageId, "delivered");
                if (!updated) {
                  updateLatestWhatsAppNotificationStatus("delivered");
                }
              } else if (status === "failed") {
                const errorDetails =
                  statusObj.errors?.[0]?.message ||
                  statusObj.errors?.[0]?.title ||
                  "Delivery failed at WhatsApp carrier network";
                const updated = updateNotificationByProviderMessageId(
                  messageId,
                  "failed",
                  errorDetails
                );
                if (!updated) {
                  updateLatestWhatsAppNotificationStatus("failed", errorDetails);
                }
              }
            }
          }
        }
      }

      return NextResponse.json({ status: "EVENT_RECEIVED" }, { status: 200 });
    }

    return NextResponse.json({ error: "Unrecognized event object" }, { status: 404 });
  } catch (error) {
    console.error("[WhatsApp Webhook] Error processing incoming event:", error);
    return NextResponse.json({ error: "Internal processing error" }, { status: 500 });
  }
}
