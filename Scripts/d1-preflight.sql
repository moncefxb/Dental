-- NOVA Dental / Cloudflare D1 preflight (READ ONLY)
-- Run against the REMOTE database only to inspect. This script changes no data.

SELECT 'tables' AS section, name AS item
FROM sqlite_master
WHERE type='table'
ORDER BY name;

SELECT 'appointments_columns' AS section, name AS item, type AS detail
FROM pragma_table_info('appointments')
ORDER BY cid;

SELECT 'rate_limit_columns' AS section, name AS item, type AS detail
FROM pragma_table_info('appointment_rate_limits')
ORDER BY cid;

SELECT 'appointment_triggers' AS section, name AS item, sql AS detail
FROM sqlite_master
WHERE type='trigger' AND tbl_name='appointments'
ORDER BY name;

SELECT 'migration_history' AS section, name AS item, applied_at AS detail
FROM d1_migrations
ORDER BY id;

-- Counts only; no patient names, phones, emails, or notes are exposed.
SELECT 'counts' AS section, 'appointments' AS item, COUNT(*) AS detail FROM appointments
UNION ALL SELECT 'counts', 'services', COUNT(*) FROM services
UNION ALL SELECT 'counts', 'dentists', COUNT(*) FROM dentists
UNION ALL SELECT 'counts', 'working_hours', COUNT(*) FROM working_hours
UNION ALL SELECT 'counts', 'patients', COUNT(*) FROM patients
UNION ALL SELECT 'counts', 'visits', COUNT(*) FROM visits
UNION ALL SELECT 'counts', 'admin_users', COUNT(*) FROM admin_users
UNION ALL SELECT 'counts', 'audit_logs', COUNT(*) FROM audit_logs;
