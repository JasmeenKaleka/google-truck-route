-- ==========================================================
-- Migration: 202607230004_website.sql
-- Part 1 - Site Settings
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Site Settings
------------------------------------------------------------

CREATE TABLE public.site_settings (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    site_name TEXT NOT NULL,

    logo_url TEXT,

    favicon_url TEXT,

    default_meta_title TEXT,

    default_meta_description TEXT,

    contact_email CITEXT,

    contact_phone TEXT,

    social_links JSONB NOT NULL
        DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    CONSTRAINT chk_site_settings_social_links
        CHECK (jsonb_typeof(social_links) = 'object')
);

------------------------------------------------------------
-- Trigger
------------------------------------------------------------

CREATE TRIGGER trg_site_settings_updated_at
BEFORE UPDATE
ON public.site_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Indexes
------------------------------------------------------------

CREATE INDEX idx_site_settings_contact_email
ON public.site_settings(contact_email);

------------------------------------------------------------
-- Seed Initial Settings
------------------------------------------------------------

INSERT INTO public.site_settings (

    site_name,
    default_meta_title,
    default_meta_description

)

VALUES (

    'Google Truck Route Platform',

    'Google Truck Route Platform',

    'Professional trucking education, compliance resources, dispatch guidance, safety updates, and consultation services.'

);

-- Continue with Part 2 (SEO Metadata)
-- Do NOT add COMMIT here.
-- ==========================================================
-- Part 2 - SEO Metadata
-- ==========================================================

------------------------------------------------------------
-- SEO Metadata
------------------------------------------------------------

CREATE TABLE public.seo_metadata (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    entity_type TEXT NOT NULL,

    entity_id UUID NOT NULL,

    title TEXT,

    description TEXT,

    keywords TEXT,

    canonical_url TEXT,

    og_image TEXT,

    robots TEXT
        DEFAULT 'index,follow',

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    CONSTRAINT chk_entity_type
        CHECK (
            entity_type IN (
                'blog',
                'video',
                'resource',
                'page',
                'announcement'
            )
        ),

    CONSTRAINT chk_robots
        CHECK (
            robots IN (
                'index,follow',
                'noindex,follow',
                'index,nofollow',
                'noindex,nofollow'
            )
        )
);

------------------------------------------------------------
-- Trigger
------------------------------------------------------------

CREATE TRIGGER trg_seo_metadata_updated_at
BEFORE UPDATE
ON public.seo_metadata
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Indexes
------------------------------------------------------------

CREATE INDEX idx_seo_entity
ON public.seo_metadata(entity_type, entity_id);

CREATE INDEX idx_seo_title
ON public.seo_metadata(title);

CREATE INDEX idx_seo_canonical
ON public.seo_metadata(canonical_url);

------------------------------------------------------------
-- Comments
------------------------------------------------------------

COMMENT ON TABLE public.seo_metadata IS
'Reusable SEO metadata for website entities.';

COMMENT ON COLUMN public.seo_metadata.entity_type IS
'Supported values: blog, video, resource, page, announcement';

COMMENT ON COLUMN public.seo_metadata.entity_id IS
'Primary key of the related entity.';

-- ==========================================================
-- Part 3 - Redirects
-- ==========================================================

------------------------------------------------------------
-- Redirect Type ENUM
------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'redirect_type'
    ) THEN

        CREATE TYPE redirect_type AS ENUM (
            '301',
            '302'
        );

    END IF;
END $$;

------------------------------------------------------------
-- Redirects
------------------------------------------------------------

CREATE TABLE public.redirects (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    source_url TEXT NOT NULL,

    destination_url TEXT NOT NULL,

    redirect_type redirect_type NOT NULL
        DEFAULT '301',

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    CONSTRAINT uq_redirect_source
        UNIQUE (source_url),

    CONSTRAINT chk_redirect_urls
        CHECK (
            source_url <> destination_url
        )
);

------------------------------------------------------------
-- Trigger
------------------------------------------------------------

CREATE TRIGGER trg_redirects_updated_at
BEFORE UPDATE
ON public.redirects
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Indexes
------------------------------------------------------------

CREATE INDEX idx_redirects_active
ON public.redirects(is_active);

CREATE INDEX idx_redirects_source
ON public.redirects(source_url);

CREATE INDEX idx_redirects_destination
ON public.redirects(destination_url);

------------------------------------------------------------
-- Comments
------------------------------------------------------------

COMMENT ON TABLE public.redirects IS
'Stores permanent and temporary URL redirects.';

COMMENT ON COLUMN public.redirects.redirect_type IS
'301 = Permanent Redirect, 302 = Temporary Redirect';

------------------------------------------------------------
-- End of Migration
------------------------------------------------------------

COMMIT;