-- ==========================================================
-- Migration: 202607230010_storage.sql
-- Purpose : Supabase Storage Buckets & Policies
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Public Assets Bucket
------------------------------------------------------------

INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'public-assets',
    'public-assets',
    TRUE,
    5242880,
    ARRAY[
        'image/png',
        'image/jpeg',
        'image/webp',
        'image/avif',
        'image/svg+xml'
    ]
)
ON CONFLICT (id) DO NOTHING;

------------------------------------------------------------
-- Resource Files Bucket
------------------------------------------------------------

INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'resources',
    'resources',
    FALSE,
    20971520,
    ARRAY[
        'application/pdf',
        'application/zip',
        'image/png',
        'image/jpeg'
    ]
)
ON CONFLICT (id) DO NOTHING;

------------------------------------------------------------
-- User Avatars Bucket
------------------------------------------------------------

INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'avatars',
    'avatars',
    TRUE,
    2097152,
    ARRAY[
        'image/png',
        'image/jpeg',
        'image/webp'
    ]
)
ON CONFLICT (id) DO NOTHING;

------------------------------------------------------------
-- Enable RLS
------------------------------------------------------------

--ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

------------------------------------------------------------
-- Cleanup Existing Policies
------------------------------------------------------------

DROP POLICY IF EXISTS public_assets_read
ON storage.objects;

DROP POLICY IF EXISTS public_assets_upload
ON storage.objects;

DROP POLICY IF EXISTS public_assets_update
ON storage.objects;

DROP POLICY IF EXISTS public_assets_delete
ON storage.objects;

DROP POLICY IF EXISTS resources_read
ON storage.objects;

DROP POLICY IF EXISTS resources_upload
ON storage.objects;

DROP POLICY IF EXISTS resources_update
ON storage.objects;

DROP POLICY IF EXISTS resources_delete
ON storage.objects;

DROP POLICY IF EXISTS avatars_read
ON storage.objects;

DROP POLICY IF EXISTS avatars_upload
ON storage.objects;

DROP POLICY IF EXISTS avatars_update
ON storage.objects;

DROP POLICY IF EXISTS avatars_delete
ON storage.objects;

------------------------------------------------------------
-- PUBLIC ASSETS
------------------------------------------------------------

CREATE POLICY public_assets_read
ON storage.objects
FOR SELECT
USING (
    bucket_id = 'public-assets'
);

CREATE POLICY public_assets_upload
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'public-assets'
    AND public.is_admin()
);

CREATE POLICY public_assets_update
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'public-assets'
    AND public.is_admin()
)
WITH CHECK (
    bucket_id = 'public-assets'
    AND public.is_admin()
);

CREATE POLICY public_assets_delete
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'public-assets'
    AND public.is_admin()
);

------------------------------------------------------------
-- RESOURCES
------------------------------------------------------------

CREATE POLICY resources_read
ON storage.objects
FOR SELECT
USING (
    bucket_id = 'resources'
);

CREATE POLICY resources_upload
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'resources'
    AND public.is_admin()
);

CREATE POLICY resources_update
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'resources'
    AND public.is_admin()
)
WITH CHECK (
    bucket_id = 'resources'
    AND public.is_admin()
);

CREATE POLICY resources_delete
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'resources'
    AND public.is_admin()
);
------------------------------------------------------------
-- AVATARS
------------------------------------------------------------

CREATE POLICY avatars_read
ON storage.objects
FOR SELECT
USING (
    bucket_id = 'avatars'
);

CREATE POLICY avatars_upload
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'avatars'
    AND public.is_admin()
);

CREATE POLICY avatars_update
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'avatars'
    AND public.is_admin()
)
WITH CHECK (
    bucket_id = 'avatars'
    AND public.is_admin()
);

CREATE POLICY avatars_delete
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'avatars'
    AND public.is_admin()
);

COMMIT;