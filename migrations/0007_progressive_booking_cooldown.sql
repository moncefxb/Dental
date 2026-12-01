-- Progressive website booking request throttling: first follow-up after 60s,
-- subsequent requests after 120s. Existing rate-limit rows start at stage 1.
ALTER TABLE appointment_rate_limits
ADD COLUMN request_count INTEGER NOT NULL DEFAULT 1;
