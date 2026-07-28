-- ==========================================================
-- Migration: 202607230007_indexes.sql
-- Purpose : Advanced Performance Indexes
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Profiles
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_profiles_role_active
ON public.profiles(role_id, is_active);

------------------------------------------------------------
-- Blogs
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_blogs_status_published
ON public.blogs(status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_blogs_category_status
ON public.blogs(category_id, status);

CREATE INDEX IF NOT EXISTS idx_blogs_author_status
ON public.blogs(author_id, status);

CREATE INDEX IF NOT EXISTS idx_blogs_featured_published
ON public.blogs(featured, published_at DESC);

------------------------------------------------------------
-- Videos
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_videos_status_published
ON public.videos(status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_videos_category_status
ON public.videos(category_id, status);

CREATE INDEX IF NOT EXISTS idx_videos_author_status
ON public.videos(author_id, status);

CREATE INDEX IF NOT EXISTS idx_videos_featured_published
ON public.videos(featured, published_at DESC);

------------------------------------------------------------
-- Resources
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_resources_status_published
ON public.resources(status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_resources_category_status
ON public.resources(category_id, status);

CREATE INDEX IF NOT EXISTS idx_resources_author_status
ON public.resources(author_id, status);

CREATE INDEX IF NOT EXISTS idx_resources_featured_downloads
ON public.resources(featured, download_count DESC);

------------------------------------------------------------
-- FAQ
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_faq_active_order
ON public.faq(is_active, display_order);

------------------------------------------------------------
-- Announcements
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_announcements_active_dates
ON public.announcements(
    is_active,
    starts_at,
    ends_at
);

------------------------------------------------------------
-- Newsletter
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_newsletter_email_active
ON public.newsletter_subscribers(email, is_active);

------------------------------------------------------------
-- Consultation Requests
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_consultation_status_created
ON public.consultation_requests(
    status,
    created_at DESC
);

------------------------------------------------------------
-- Contact Messages
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_contact_status_created
ON public.contact_messages(
    status,
    created_at DESC
);

------------------------------------------------------------
-- Affiliate Links
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_affiliate_active_order
ON public.affiliate_links(
    is_active,
    display_order
);

------------------------------------------------------------
-- Donations
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_donations_status_date
ON public.donations(
    payment_status,
    donated_at DESC
);

CREATE INDEX IF NOT EXISTS idx_donations_currency
ON public.donations(currency);

------------------------------------------------------------
-- Audit Logs
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_audit_user_created
ON public.audit_logs(
    user_id,
    created_at DESC
);

CREATE INDEX IF NOT EXISTS idx_audit_entity_created
ON public.audit_logs(
    entity,
    created_at DESC
);

------------------------------------------------------------
-- Partial Indexes
------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_blogs_live
ON public.blogs(published_at DESC)
WHERE status = 'Published'
AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_videos_live
ON public.videos(published_at DESC)
WHERE status = 'Published'
AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_resources_live
ON public.resources(published_at DESC)
WHERE status = 'Published'
AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_active_announcements
ON public.announcements(starts_at, ends_at)
WHERE is_active = TRUE
AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_active_affiliates
ON public.affiliate_links(display_order)
WHERE is_active = TRUE
AND deleted_at IS NULL;

------------------------------------------------------------
-- End Migration
------------------------------------------------------------

COMMIT;