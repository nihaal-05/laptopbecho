-- ==============================================================================
-- LAPTOP BECHO — PRODUCTION DATABASE MIGRATION 001
-- Target: PostgreSQL / Supabase
-- Description: Creates device_enquiries and notification_deliveries tables
-- ==============================================================================

-- 1. Create device_enquiries table
CREATE TABLE IF NOT EXISTS device_enquiries (
  id BIGSERIAL PRIMARY KEY,
  reference_code VARCHAR(64) UNIQUE NOT NULL,
  device_type VARCHAR(32) NOT NULL, -- 'laptop', 'desktop', 'ram', 'ssd', 'hdd'
  manufacturer VARCHAR(64) NOT NULL,
  model VARCHAR(128) NOT NULL,
  specifications_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  working_status VARCHAR(64) NOT NULL,
  cosmetic_condition VARCHAR(64) NOT NULL,
  issues_description TEXT DEFAULT '',
  additional_notes TEXT DEFAULT '',
  customer_name VARCHAR(128) NOT NULL,
  customer_phone VARCHAR(32) NOT NULL,
  customer_email VARCHAR(128),
  hyderabad_locality VARCHAR(128) NOT NULL,
  contact_preference VARCHAR(32) NOT NULL DEFAULT 'phone',
  attachment_references JSONB NOT NULL DEFAULT '[]'::jsonb,
  consent_record SMALLINT NOT NULL DEFAULT 1,
  source_page VARCHAR(256) DEFAULT '/sell',
  status VARCHAR(32) NOT NULL DEFAULT 'submitted',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for high-performance querying and security
CREATE INDEX IF NOT EXISTS idx_device_enquiries_reference_code ON device_enquiries (reference_code);
CREATE INDEX IF NOT EXISTS idx_device_enquiries_customer_phone ON device_enquiries (customer_phone);
CREATE INDEX IF NOT EXISTS idx_device_enquiries_status ON device_enquiries (status);
CREATE INDEX IF NOT EXISTS idx_device_enquiries_device_type ON device_enquiries (device_type);
CREATE INDEX IF NOT EXISTS idx_device_enquiries_created_at ON device_enquiries (created_at DESC);

-- 2. Create notification_deliveries table (Outbox & audit trail)
CREATE TABLE IF NOT EXISTS notification_deliveries (
  id BIGSERIAL PRIMARY KEY,
  enquiry_id BIGINT NOT NULL REFERENCES device_enquiries(id) ON DELETE CASCADE,
  reference_code VARCHAR(64) NOT NULL,
  channel VARCHAR(32) NOT NULL DEFAULT 'whatsapp',
  recipient VARCHAR(32) NOT NULL, -- '919763436459'
  provider_message_id VARCHAR(128),
  payload TEXT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'pending', -- 'pending', 'sent', 'delivered', 'failed', 'pending_configuration'
  attempt_count INT NOT NULL DEFAULT 1,
  last_attempt_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_error_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for notification polling, webhooks and retries
CREATE INDEX IF NOT EXISTS idx_notifications_enquiry_id ON notification_deliveries (enquiry_id);
CREATE INDEX IF NOT EXISTS idx_notifications_reference_code ON notification_deliveries (reference_code);
CREATE INDEX IF NOT EXISTS idx_notifications_provider_message_id ON notification_deliveries (provider_message_id);
CREATE INDEX IF NOT EXISTS idx_notifications_status ON notification_deliveries (status);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notification_deliveries (created_at DESC);

-- Comments on tables and columns
COMMENT ON TABLE device_enquiries IS 'Customer selling enquiries for laptops, desktops, RAM, SSD, and HDD across Hyderabad';
COMMENT ON COLUMN device_enquiries.reference_code IS 'Public unique collision-resistant reference code format: LB-YYYY-XXXXX';
COMMENT ON COLUMN device_enquiries.specifications_json IS 'Structured technical specifications tailored per device category';
COMMENT ON TABLE notification_deliveries IS 'Durable outbox and webhook delivery records for official WhatsApp notifications';
