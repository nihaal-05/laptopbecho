/**
 * LAPTOP BECHO — OFFICIAL BUSINESS CONTACT CONFIGURATION (Prompt Section 15)
 * Central source of truth for public contact channels, telephone links,
 * WhatsApp destination, and structured message builders.
 */

export const CONTACT_CONFIG = {
  businessName: "Laptop Becho",
  tagline: "Purana Laptop? Becho Smart.",
  displayPhone: "097634 36459",
  internationalPhone: "+91 97634 36459",
  telephoneHref: "tel:+919763436459",
  whatsappNumber: "919763436459",
  whatsappUrl: "https://wa.me/919763436459",
  defaultWhatsAppMessage:
    "Hi Laptop Becho, I would like to enquire about selling my device.",
  serviceArea: "Hyderabad, Telangana",
  whatsappEnabled: true,
} as const;

/**
 * Generate properly URL-encoded WhatsApp chat link with optional pre-filled message
 */
export function getWhatsAppChatUrl(customMessage?: string): string {
  const msg = customMessage || CONTACT_CONFIG.defaultWhatsAppMessage;
  return `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(msg)}`;
}

/**
 * Generate customer enquiry confirmation WhatsApp message referencing a real generated reference code
 */
export function getEnquiryWhatsAppUrl(
  referenceCode: string,
  deviceDescription = "device",
  customerName?: string
): string {
  const greeting = customerName
    ? `Hello Laptop Becho, my name is ${customerName}.`
    : `Hello Laptop Becho,`;

  const message =
    `${greeting} I have submitted a selling enquiry for my ${deviceDescription} across Hyderabad.\n\n` +
    `Reference: ${referenceCode}\n\n` +
    `Please review my details and share the evaluation next steps. Thank you!`;

  return `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
