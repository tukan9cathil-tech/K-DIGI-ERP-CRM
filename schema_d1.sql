-- Jalankan di Cloudflare D1 Console atau via Wrangler:
-- npx wrangler d1 execute kiblat-properti-db --file=./schema_d1.sql

CREATE TABLE IF NOT EXISTS kiblat_cloud_state (
  workspace_id TEXT PRIMARY KEY,
  data_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS d1_audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  workspace_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  created_at TEXT NOT NULL
);