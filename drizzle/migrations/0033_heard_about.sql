-- 23 Dec 2026: agent-booking readiness (Dec 23 briefing item 1)
-- Self-reported referral channel for the "How did you hear about us?" field.
-- Applied to production TiDB on 23 Dec 2026 via ALTER TABLE; this file records
-- the statement for fresh-environment rebuilds. Nullable: the field is optional
-- and existing rows keep NULL.
ALTER TABLE `leads` ADD COLUMN `heardAbout` VARCHAR(200) NULL AFTER `channel`;
