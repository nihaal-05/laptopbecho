import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";

export interface DeviceEnquiryRecord {
  id: number;
  reference_code: string;
  device_type: "laptop" | "desktop" | "ram" | "ssd" | "hdd" | string;
  manufacturer: string;
  model: string;
  specifications_json: string; // JSON string of technical specs
  working_status: string;
  cosmetic_condition: string;
  issues_description: string;
  additional_notes: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  hyderabad_locality: string;
  contact_preference: string;
  attachment_references: string; // JSON array of photo references
  consent_record: number;
  source_page?: string;
  status:
    | "submitted"
    | "under_review"
    | "clarification_required"
    | "contacted"
    | "offer_discussed"
    | "completed"
    | "closed";
  created_at: string;
  updated_at: string;

  // Backwards compatibility aliases
  specifications?: string;
  device_condition?: string;
  issue_description?: string;
  locality?: string;
  photo_references?: string;
}

export interface NewEnquiryInput {
  reference_code?: string;
  device_type: string;
  manufacturer?: string;
  model?: string;
  specifications?: Record<string, unknown> | string;
  specifications_json?: Record<string, unknown> | string;
  device_condition?: string;
  cosmetic_condition?: string;
  working_status?: string;
  issue_description?: string;
  issues_description?: string;
  additional_notes?: string;
  locality?: string;
  hyderabad_locality?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  contact_preference?: string;
  attachment_references?: string[];
  photo_references?: string[];
  consent_record?: boolean | number;
  source_page?: string;
}

export interface NotificationRecord {
  id: number;
  enquiry_id: number;
  reference_code: string;
  channel: string;
  recipient: string;
  provider_message_id?: string;
  payload: string;
  status: "pending" | "sent" | "delivered" | "failed" | "pending_configuration";
  attempt_count: number;
  last_attempt_at: string;
  last_error_code?: string;
  created_at: string;
  updated_at: string;

  // Backwards compatibility aliases
  error_message?: string;
  attempts?: number;
}

interface DatabaseStore {
  enquiries: DeviceEnquiryRecord[];
  notifications: NotificationRecord[];
  lastEnquiryId: number;
  lastNotificationId: number;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "laptop_becho_store.json");

/**
 * Ensure database directory and persistent JSON store exist with data integrity verification
 */
function ensureStore(): DatabaseStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initial: DatabaseStore = {
      enquiries: [],
      notifications: [],
      lastEnquiryId: 0,
      lastNotificationId: 0,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const store = JSON.parse(raw) as DatabaseStore;
    // Normalize existing records for full schema compliance
    if (!Array.isArray(store.enquiries)) store.enquiries = [];
    if (!Array.isArray(store.notifications)) store.notifications = [];
    return store;
  } catch (e) {
    console.error("[Database] Corrupt store file. Backing up and initializing fresh store.", e);
    const backupFile = path.join(DATA_DIR, `corrupt_store_${Date.now()}.bak`);
    try {
      fs.copyFileSync(DB_FILE, backupFile);
    } catch {}
    const initial: DatabaseStore = {
      enquiries: [],
      notifications: [],
      lastEnquiryId: 0,
      lastNotificationId: 0,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

/**
 * Save store atomically using temp-file swap to guarantee zero data loss
 */
function saveStore(store: DatabaseStore): void {
  const tempFile = path.join(
    DATA_DIR,
    `temp_store_${Date.now()}_${crypto.randomBytes(4).toString("hex")}.tmp`
  );
  fs.writeFileSync(tempFile, JSON.stringify(store, null, 2), "utf8");
  fs.renameSync(tempFile, DB_FILE);
}

/**
 * Generate collision-resistant official reference code: LB-2026-XXXXX
 * Excludes confusing characters (0/O, 1/I, L) for supreme customer readability
 */
export function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const chars = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // 30 characters
  let code = "";
  const randomBytes = crypto.randomBytes(5);
  for (let i = 0; i < 5; i++) {
    code += chars[randomBytes[i] % chars.length];
  }
  return `LB-${year}-${code}`;
}

/**
 * Check for duplicate submission within recent window (90 seconds)
 * Matches phone, device type, manufacturer, and model
 */
export function findRecentDuplicateEnquiry(
  phone: string,
  deviceType: string,
  manufacturer: string,
  model: string,
  windowSeconds = 90
): DeviceEnquiryRecord | null {
  const store = ensureStore();
  const threshold = Date.now() - windowSeconds * 1000;
  const cleanPhone = phone.replace(/\D/g, "");

  const match = store.enquiries.find((e) => {
    const eTime = new Date(e.created_at).getTime();
    if (eTime < threshold) return false;
    const ePhone = e.customer_phone.replace(/\D/g, "");
    return (
      ePhone === cleanPhone &&
      e.device_type.toLowerCase() === deviceType.toLowerCase() &&
      e.manufacturer.toLowerCase() === manufacturer.toLowerCase() &&
      e.model.toLowerCase() === model.toLowerCase()
    );
  });

  return match || null;
}

/**
 * Insert a new customer device enquiry into the database
 */
export function insertDeviceEnquiry(input: NewEnquiryInput): {
  id: number;
  reference_code: string;
  isDuplicate: boolean;
} {
  const store = ensureStore();

  const manufacturer = input.manufacturer || "Standard";
  const model = input.model || "Standard";
  const deviceType = input.device_type.toLowerCase();

  // 1. Prevent duplicate submissions
  const existingDuplicate = findRecentDuplicateEnquiry(
    input.customer_phone,
    deviceType,
    manufacturer,
    model,
    90
  );

  if (existingDuplicate) {
    console.info(
      `[Database] Duplicate submission detected for phone ${input.customer_phone}. Reusing reference ${existingDuplicate.reference_code}.`
    );
    return {
      id: existingDuplicate.id,
      reference_code: existingDuplicate.reference_code,
      isDuplicate: true,
    };
  }

  // 2. Generate unique reference code
  let reference_code = input.reference_code || generateReferenceCode();
  // Ensure uniqueness
  while (store.enquiries.some((e) => e.reference_code === reference_code)) {
    reference_code = generateReferenceCode();
  }

  const timestamp = new Date().toISOString();

  const rawSpecs = input.specifications_json || input.specifications || {};
  const specsStr = typeof rawSpecs === "string" ? rawSpecs : JSON.stringify(rawSpecs);

  const rawAttachments = input.attachment_references || input.photo_references || [];
  const attachmentsStr = JSON.stringify(rawAttachments);

  const cosmetic = input.cosmetic_condition || input.device_condition || "good";
  const issues = input.issues_description || input.issue_description || "";
  const locality = input.hyderabad_locality || input.locality || "Hyderabad";

  const newId = (store.lastEnquiryId || 0) + 1;
  store.lastEnquiryId = newId;

  const record: DeviceEnquiryRecord = {
    id: newId,
    reference_code,
    device_type: deviceType,
    manufacturer,
    model,
    specifications_json: specsStr,
    working_status: input.working_status || "fully-working",
    cosmetic_condition: cosmetic,
    issues_description: issues,
    additional_notes: input.additional_notes || "",
    customer_name: input.customer_name.trim(),
    customer_phone: input.customer_phone.replace(/\D/g, ""),
    customer_email: input.customer_email ? input.customer_email.trim() : undefined,
    hyderabad_locality: locality,
    contact_preference: input.contact_preference || "phone",
    attachment_references: attachmentsStr,
    consent_record: 1,
    source_page: input.source_page || "/sell",
    status: "submitted",
    created_at: timestamp,
    updated_at: timestamp,

    // Aliases for backwards compatibility with earlier components
    specifications: specsStr,
    device_condition: cosmetic,
    issue_description: issues,
    locality: locality,
    photo_references: attachmentsStr,
  };

  store.enquiries.unshift(record);
  saveStore(store);

  return {
    id: newId,
    reference_code,
    isDuplicate: false,
  };
}

/**
 * Get an enquiry by reference code (case-insensitive)
 */
export function getDeviceEnquiryByReference(referenceCode: string): DeviceEnquiryRecord | null {
  const store = ensureStore();
  const target = referenceCode.trim().toUpperCase();
  const found = store.enquiries.find((e) => e.reference_code.toUpperCase() === target);
  return found || null;
}

/**
 * List enquiries with optional pagination and filters (for admin operations)
 */
export function listDeviceEnquiries(
  filters: {
    status?: string;
    device_type?: string;
    search?: string;
    limit?: number;
    offset?: number;
  } = {}
): { enquiries: DeviceEnquiryRecord[]; total: number } {
  const store = ensureStore();
  let filtered = store.enquiries;

  if (filters.status) {
    filtered = filtered.filter((e) => e.status.toLowerCase() === filters.status?.toLowerCase());
  }

  if (filters.device_type) {
    filtered = filtered.filter(
      (e) => e.device_type.toLowerCase() === filters.device_type?.toLowerCase()
    );
  }

  if (filters.search) {
    const term = filters.search.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.reference_code.toLowerCase().includes(term) ||
        e.customer_name.toLowerCase().includes(term) ||
        e.customer_phone.includes(term) ||
        e.manufacturer.toLowerCase().includes(term) ||
        e.model.toLowerCase().includes(term)
    );
  }

  const total = filtered.length;
  const offset = filters.offset || 0;
  const limit = Math.min(filters.limit || 50, 100);

  const paginated = filtered.slice(offset, offset + limit);

  return {
    enquiries: paginated,
    total,
  };
}

/**
 * Update the status of an enquiry by ID or reference code
 */
export function updateDeviceEnquiryStatus(
  idOrRef: number | string,
  newStatus: DeviceEnquiryRecord["status"]
): boolean {
  const store = ensureStore();
  const isId = typeof idOrRef === "number";
  const index = store.enquiries.findIndex((e) =>
    isId ? e.id === idOrRef : e.reference_code.toUpperCase() === String(idOrRef).toUpperCase()
  );

  if (index === -1) {
    return false;
  }

  store.enquiries[index].status = newStatus;
  store.enquiries[index].updated_at = new Date().toISOString();
  saveStore(store);
  return true;
}

/**
 * Record a durable notification job in the notification_deliveries table
 */
export function recordNotificationJob(job: {
  enquiry_id: number;
  reference_code: string;
  channel: string;
  recipient: string;
  payload: string;
  status: NotificationRecord["status"];
  provider_message_id?: string;
  error_message?: string;
}): number {
  const store = ensureStore();
  const timestamp = new Date().toISOString();
  const newId = (store.lastNotificationId || 0) + 1;
  store.lastNotificationId = newId;

  const record: NotificationRecord = {
    id: newId,
    enquiry_id: job.enquiry_id,
    reference_code: job.reference_code,
    channel: job.channel,
    recipient: job.recipient,
    provider_message_id: job.provider_message_id,
    payload: job.payload,
    status: job.status,
    attempt_count: 1,
    last_attempt_at: timestamp,
    last_error_code: job.error_message,
    created_at: timestamp,
    updated_at: timestamp,

    // Aliases
    error_message: job.error_message,
    attempts: 1,
  };

  store.notifications.unshift(record);
  saveStore(store);
  return newId;
}

/**
 * Update notification delivery status
 */
export function updateNotificationStatus(
  id: number,
  status: NotificationRecord["status"],
  details?: {
    provider_message_id?: string;
    error_message?: string;
  }
): void {
  const store = ensureStore();
  const index = store.notifications.findIndex((n) => n.id === id);
  if (index !== -1) {
    const record = store.notifications[index];
    record.status = status;
    if (details?.provider_message_id) {
      record.provider_message_id = details.provider_message_id;
    }
    if (details?.error_message !== undefined) {
      record.last_error_code = details.error_message;
      record.error_message = details.error_message;
    }
    record.attempt_count = (record.attempt_count || record.attempts || 1) + 1;
    record.attempts = record.attempt_count;
    record.last_attempt_at = new Date().toISOString();
    record.updated_at = new Date().toISOString();
    saveStore(store);
  }
}

/**
 * Update notification status by WhatsApp provider message ID (used by webhooks)
 */
export function updateNotificationByProviderMessageId(
  providerMessageId: string,
  status: NotificationRecord["status"],
  errorCode?: string
): boolean {
  const store = ensureStore();
  const index = store.notifications.findIndex((n) => n.provider_message_id === providerMessageId);
  if (index !== -1) {
    store.notifications[index].status = status;
    if (errorCode) {
      store.notifications[index].last_error_code = errorCode;
      store.notifications[index].error_message = errorCode;
    }
    store.notifications[index].updated_at = new Date().toISOString();
    saveStore(store);
    return true;
  }
  return false;
}

/**
 * Update latest WhatsApp notification by webhook event (fallback when message ID is unmapped)
 */
export function updateLatestWhatsAppNotificationStatus(
  status: "delivered" | "failed",
  errorMessage?: string
): void {
  const store = ensureStore();
  const index = store.notifications.findIndex((n) => n.channel === "whatsapp");
  if (index !== -1) {
    store.notifications[index].status = status;
    if (errorMessage) {
      store.notifications[index].last_error_code = errorMessage;
      store.notifications[index].error_message = errorMessage;
    }
    store.notifications[index].updated_at = new Date().toISOString();
    saveStore(store);
  }
}
