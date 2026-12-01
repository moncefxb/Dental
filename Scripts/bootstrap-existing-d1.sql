-- NOVA Dental: ONE-TIME migration-history bootstrap.
--
-- IMPORTANT:
-- 1) This is NOT a schema migration and does not repair missing columns/tables.
-- 2) Run only after a verified, restorable D1 backup exists.
-- 3) First run scripts/d1-preflight.sql and compare the result with the
--    expected production schema and the code currently deployed.
-- 4) Do NOT run migrations/0005_booking_tokens.sql: current production
--    appointments code does not use manage_token_hash.
-- 5) Do not run this if any listed migration's effects are absent.
--
-- This records only migrations whose effects were previously verified:
-- 0001, 0002, 0003, 0004, 0006, 0007.
-- 0005 is deliberately excluded.
--
-- The statements below only create the migration ledger and insert names.
-- They do not modify appointments, patients, or other clinic records.

CREATE TABLE IF NOT EXISTS d1_migrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE,
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

INSERT OR IGNORE INTO d1_migrations (name) VALUES
  ('0001_baseline_reconstructed.sql'),
  ('0002_nova_ultimate.sql'),
  ('0003_appointment_conflicts.sql'),
  ('0004_platform_core.sql'),
  ('0006_remove_public_appointment_references.sql'),
  ('0007_progressive_booking_cooldown.sql');
