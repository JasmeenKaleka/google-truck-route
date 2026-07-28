-- ==========================================================
-- Migration: 202607230008_rls.sql
-- Purpose : Row Level Security (RLS)
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Enable RLS
------------------------------------------------------------

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.video_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.resource_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.faq ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.redirects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

------------------------------------------------------------
-- Public Read Policies
------------------------------------------------------------

CREATE POLICY blogs_public_read
ON public.blogs
FOR SELECT
USING (
    status = 'Published'
    AND deleted_at IS NULL
);

CREATE POLICY videos_public_read
ON public.videos
FOR SELECT
USING (
    status = 'Published'
    AND deleted_at IS NULL
);

CREATE POLICY resources_public_read
ON public.resources
FOR SELECT
USING (
    status = 'Published'
    AND deleted_at IS NULL
);

CREATE POLICY blog_categories_public_read
ON public.blog_categories
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY video_categories_public_read
ON public.video_categories
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY resource_categories_public_read
ON public.resource_categories
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY faq_public_read
ON public.faq
FOR SELECT
USING (
    is_active = TRUE
    AND deleted_at IS NULL
);

CREATE POLICY announcements_public_read
ON public.announcements
FOR SELECT
USING (
    is_active = TRUE
    AND deleted_at IS NULL
);

CREATE POLICY site_settings_public_read
ON public.site_settings
FOR SELECT
USING (TRUE);

CREATE POLICY seo_metadata_public_read
ON public.seo_metadata
FOR SELECT
USING (TRUE);

CREATE POLICY redirects_public_read
ON public.redirects
FOR SELECT
USING (is_active = TRUE);

CREATE POLICY affiliate_links_public_read
ON public.affiliate_links
FOR SELECT
USING (
    is_active = TRUE
    AND deleted_at IS NULL
);

------------------------------------------------------------
-- Administrator Policies
------------------------------------------------------------

CREATE POLICY profiles_admin_all
ON public.profiles
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY roles_admin_all
ON public.roles
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY permissions_admin_all
ON public.permissions
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY role_permissions_admin_all
ON public.role_permissions
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY blogs_admin_all
ON public.blogs
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY blog_categories_admin_all
ON public.blog_categories
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY videos_admin_all
ON public.videos
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY video_categories_admin_all
ON public.video_categories
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY resources_admin_all
ON public.resources
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY resource_categories_admin_all
ON public.resource_categories
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY faq_admin_all
ON public.faq
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY announcements_admin_all
ON public.announcements
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY site_settings_admin_all
ON public.site_settings
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY seo_metadata_admin_all
ON public.seo_metadata
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY redirects_admin_all
ON public.redirects
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY newsletter_admin_all
ON public.newsletter_subscribers
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY consultation_admin_all
ON public.consultation_requests
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY contact_admin_all
ON public.contact_messages
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY affiliate_admin_all
ON public.affiliate_links
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY donations_admin_all
ON public.donations
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY audit_logs_admin_all
ON public.audit_logs
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

COMMIT;