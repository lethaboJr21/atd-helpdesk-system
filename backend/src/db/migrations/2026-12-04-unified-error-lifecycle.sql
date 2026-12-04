CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS error_log_entries (
 "errorId" UUID PRIMARY KEY DEFAULT gen_random_uuid(), "correlationId" UUID UNIQUE NOT NULL DEFAULT gen_random_uuid(),
 "errorType" VARCHAR(120) NOT NULL, "errorMessage" TEXT NOT NULL, "stackTrace" TEXT, "sourceFile" VARCHAR(500),
 "buildVersion" VARCHAR(80), "timestamp" TIMESTAMPTZ NOT NULL DEFAULT NOW(), "severity" VARCHAR(20) NOT NULL DEFAULT 'Medium',
 "occurrenceCount" INT NOT NULL DEFAULT 1, "lastOccurredAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(), "instrumentationMarker" VARCHAR(120),
 "dedupKey" VARCHAR(255) NOT NULL, "archived_at" TIMESTAMPTZ, "resolutionStatus" VARCHAR(30) NOT NULL DEFAULT 'open',
 "resolutionSolution" TEXT, "fixedAt" TIMESTAMPTZ, "fixedBy" INTEGER REFERENCES users(id) ON DELETE SET NULL,
 "assignedTo" INTEGER REFERENCES users(id) ON DELETE SET NULL, "rootCauseSummary" TEXT, "verificationNote" TEXT,
 "commitReference" VARCHAR(120), "deploymentReference" VARCHAR(200), "reopenCount" INTEGER NOT NULL DEFAULT 0,
 "acceptedRiskReason" TEXT, "acceptedRiskAt" TIMESTAMPTZ, "acceptedRiskBy" INTEGER REFERENCES users(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS error_snapshots ("snapshotId" UUID PRIMARY KEY DEFAULT gen_random_uuid(),"correlationId" UUID UNIQUE NOT NULL REFERENCES error_log_entries("correlationId") ON DELETE CASCADE,"activeRoute" VARCHAR(500),"componentHierarchy" JSONB,"userSessionContext" JSONB,"recentActionTrail" JSONB,"environmentMetadata" JSONB,"buildVersion" VARCHAR(80),"isPartial" BOOLEAN NOT NULL DEFAULT FALSE,"missingFields" TEXT[],"capturedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE TABLE IF NOT EXISTS root_cause_records ("rootCauseId" UUID PRIMARY KEY DEFAULT gen_random_uuid(),"correlationId" UUID UNIQUE NOT NULL REFERENCES error_log_entries("correlationId") ON DELETE CASCADE,"suspectedOrigin" TEXT,"contributingFactors" TEXT[],"status" VARCHAR(20) NOT NULL DEFAULT 'unconfirmed',"confirmedBy" INT,"reasoningTrail" TEXT,"inferredAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),"confirmedAt" TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS error_lifecycle_events (id BIGSERIAL PRIMARY KEY,"correlationId" UUID NOT NULL REFERENCES error_log_entries("correlationId") ON DELETE CASCADE,event_type VARCHAR(40) NOT NULL,previous_status VARCHAR(30),new_status VARCHAR(30),summary TEXT,detail JSONB NOT NULL DEFAULT '{}'::jsonb,actor_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
ALTER TABLE error_log_entries ADD COLUMN IF NOT EXISTS "assignedTo" INTEGER REFERENCES users(id) ON DELETE SET NULL,ADD COLUMN IF NOT EXISTS "rootCauseSummary" TEXT,ADD COLUMN IF NOT EXISTS "verificationNote" TEXT,ADD COLUMN IF NOT EXISTS "commitReference" VARCHAR(120),ADD COLUMN IF NOT EXISTS "deploymentReference" VARCHAR(200),ADD COLUMN IF NOT EXISTS "reopenCount" INTEGER NOT NULL DEFAULT 0,ADD COLUMN IF NOT EXISTS "acceptedRiskReason" TEXT,ADD COLUMN IF NOT EXISTS "acceptedRiskAt" TIMESTAMPTZ,ADD COLUMN IF NOT EXISTS "acceptedRiskBy" INTEGER REFERENCES users(id) ON DELETE SET NULL;
DO $$ BEGIN IF EXISTS(SELECT 1 FROM pg_constraint WHERE conname='error_log_resolution_status_check') THEN ALTER TABLE error_log_entries DROP CONSTRAINT error_log_resolution_status_check; END IF; ALTER TABLE error_log_entries ADD CONSTRAINT error_log_resolution_status_check CHECK ("resolutionStatus" IN ('open','acknowledged','investigating','verification_pending','fixed','reopened','accepted_risk')); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
CREATE INDEX IF NOT EXISTS idx_error_log_dedup_time ON error_log_entries("dedupKey","lastOccurredAt");
CREATE INDEX IF NOT EXISTS idx_error_log_resolution_status_time ON error_log_entries("resolutionStatus","lastOccurredAt" DESC);
CREATE INDEX IF NOT EXISTS idx_error_lifecycle_correlation_time ON error_lifecycle_events("correlationId",created_at DESC);
