import path from "node:path";
import fs from "node:fs";

export interface DeviceEnquiryRecord {
  id: number;
  reference_code: string;
  device_type: string;
  manufacturer: string;
  model: string;
  specifications: string; // JSON
  device_condition: string;
  working_status: string;
  issue_description: string;
  locality: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  contact_preference: string;
  photo_references?: string; // JSON
  consent_record: number;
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
}

export interface NewEnquiryInput {
  reference_code?: string;
  device_type: string;
  manufacturer?: string;
  model?: string;
  specifications?: Record<string, unknown> | string;
  device_condition?: string;
  working_status?: string;
  issue_description?: string;
  locality?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  contact_preference?: string;
  photo_references?: string[];
  consent_record?: boolean;
}

export interface NotificationRecord {
  id: number;
  enquiry_id: number;
  reference_code: string;
  channel: string;
  recipient: string;
  payload: string;
  status: "pending" | "delivered" | "failed" | "pending_configuration";
  error_message?: string;
  attempts: number;
  created_at: string;
  updated_at: string;
}

interface DatabaseStore {
  enquiries: DeviceEnquiryRecord[];
  notifications: NotificationRecord[];
  lastEnquiryId: number;
  lastNotificationId: number;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "laptop_becho_store.json");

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
    return JSON.parse(raw) as DatabaseStore;
  } catch (e) {
    console.error("[Database] Corrupt store file. Backing up and initializing new store.", e);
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

function saveStore(store: DatabaseStore): void {
  const tempFile = path.join(DATA_DIR, `temp_store_${Date.now()}_${Math.random().toString(36).slice(2)}.tmp`);
  fs.writeFileSync(tempFile, JSON.stringify(store, null, 2), "utf8");
  fs.renameSync(tempFile, DB_FILE);
}

/**
 * Generate unique, professional reference code: LB-HYD-[TIMESTAMP]-[RANDOM]
 */
export function generateReferenceCode(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `LB-HYD-${ts}-${rand}`;
}

/**
 * Insert a new customer device enquiry
 */
export function insertDeviceEnquiry(input: NewEnquiryInput): { id: number; reference_code: string } {
  const store = ensureStore();
  const reference_code = input.reference_code || generateReferenceCode();
  const timestamp = new Date().toISOString();

  const specsStr =
    typeof input.specifications === "string"
      ? input.specifications
      : JSON.stringify(input.specifications || {});

  const photosStr = JSON.stringify(input.photo_references || []);

  const newId = (store.lastEnquiryId || 0) + 1;
  store.lastEnquiryId = newId;

  const record: DeviceEnquiryRecord = {
    id: newId,
    reference_code,
    device_type: input.device_type,
    manufacturer: input.manufacturer || "Standard",
    model: input.model || "Standard",
    specifications: specsStr,
    device_condition: input.device_condition || "good",
    working_status: input.working_status || "working",
    issue_description: input.issue_description || "",
    locality: input.locality || "Hyderabad",
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email || undefined,
    contact_preference: input.contact_preference || "phone",
    photo_references: photosStr,
    consent_record: 1,
    status: "submitted",
    created_at: timestamp,
    updated_at: timestamp,
  };

  store.enquiries.unshift(record);
  saveStore(store);

  return {
    id: newId,
    reference_code,
  };
}

/**
 * Get an enquiry by reference code
 */
export function getDeviceEnquiryByReference(referenceCode: string): DeviceEnquiryRecord | null {
  const store = ensureStore();
  return store.enquiries.find((e) => e.reference_code.toUpperCase() === referenceCode.toUpperCase()) || null;
}

/**
 * List enquiries with optional filters
 */
export function listDeviceEnquiries(
  filters: {
    status?: string;
    device_type?: string;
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
    filtered = filtered.filter((e) => e.device_type.toLowerCase() === filters.device_type?.toLowerCase());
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
 * Update the status of an enquiry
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
 * Record a notification job
 */
export function recordNotificationJob(job: {
  enquiry_id: number;
  reference_code: string;
  channel: string;
  recipient: string;
  payload: string;
  status: NotificationRecord["status"];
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
    payload: job.payload,
    status: job.status,
    error_message: job.error_message,
    attempts: 1,
    created_at: timestamp,
    updated_at: timestamp,
  };

  store.notifications.unshift(record);
  saveStore(store);
  return newId;
}

/**
 * Update notification status
 */
export function updateNotificationStatus(
  id: number,
  status: NotificationRecord["status"],
  errorMessage?: string
): void {
  const store = ensureStore();
  const index = store.notifications.findIndex((n) => n.id === id);
  if (index !== -1) {
    store.notifications[index].status = status;
    store.notifications[index].error_message = errorMessage || undefined;
    store.notifications[index].attempts += 1;
    store.notifications[index].updated_at = new Date().toISOString();
    saveStore(store);
  }
}

/**
 * Update latest WhatsApp notification by webhook event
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
      store.notifications[index].error_message = errorMessage;
    }
    store.notifications[index].updated_at = new Date().toISOString();
    saveStore(store);
  }
}
