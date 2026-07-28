-- ==========================================================
-- Migration: 202607230001_extensions.sql
-- Description: Enable PostgreSQL extensions and common functions
-- Project: Google Truck Route Platform
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Extensions
------------------------------------------------------------

-- UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Case-insensitive text (optional but recommended)
CREATE EXTENSION IF NOT EXISTS "citext";

-- Trigram search (useful for search later)
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

------------------------------------------------------------
-- Common Trigger Function
------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = timezone('utc', now());
    RETURN NEW;
END;
$$;

------------------------------------------------------------
-- Timestamp Helper
------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.current_utc_timestamp()
RETURNS timestamptz
LANGUAGE sql
STABLE
AS $$
    SELECT timezone('utc', now());
$$;

COMMIT;