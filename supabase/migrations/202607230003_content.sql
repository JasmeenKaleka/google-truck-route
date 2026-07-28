-- ==========================================================
-- Migration: 202607230003_content.sql
-- Part 1 - Blog Categories & Blogs
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Content Status ENUM
------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'content_status'
    ) THEN
        CREATE TYPE content_status AS ENUM (
            'Draft',
            'Published',
            'Archived'
        );
    END IF;
END $$;

------------------------------------------------------------
-- Blog Categories
------------------------------------------------------------

CREATE TABLE public.blog_categories (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,

    slug TEXT NOT NULL
        UNIQUE,

    description TEXT,

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    display_order INTEGER NOT NULL
        DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Blogs
------------------------------------------------------------

CREATE TABLE public.blogs (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    author_id UUID NOT NULL,

    category_id UUID NOT NULL,

    title TEXT NOT NULL,

    slug TEXT NOT NULL
        UNIQUE,

    excerpt TEXT,

    content TEXT NOT NULL,

    featured_image TEXT,

    status content_status NOT NULL
        DEFAULT 'Draft',

    featured BOOLEAN NOT NULL
        DEFAULT FALSE,

    allow_comments BOOLEAN NOT NULL
        DEFAULT FALSE,

    reading_time INTEGER
        CHECK (reading_time IS NULL OR reading_time >= 0),

    meta_title TEXT,

    meta_description TEXT,

    canonical_url TEXT,

    og_image TEXT,

    published_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    deleted_at TIMESTAMPTZ,

    CONSTRAINT fk_blog_author
        FOREIGN KEY (author_id)
        REFERENCES public.profiles(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_blog_category
        FOREIGN KEY (category_id)
        REFERENCES public.blog_categories(id)
        ON DELETE RESTRICT
);

------------------------------------------------------------
-- Triggers
------------------------------------------------------------

CREATE TRIGGER trg_blog_categories_updated_at
BEFORE UPDATE
ON public.blog_categories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_blogs_updated_at
BEFORE UPDATE
ON public.blogs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Blog Category Indexes
------------------------------------------------------------

CREATE INDEX idx_blog_categories_name
ON public.blog_categories(name);

CREATE INDEX idx_blog_categories_active
ON public.blog_categories(is_active);

CREATE INDEX idx_blog_categories_display_order
ON public.blog_categories(display_order);

------------------------------------------------------------
-- Blog Indexes
------------------------------------------------------------

CREATE INDEX idx_blogs_author
ON public.blogs(author_id);

CREATE INDEX idx_blogs_category
ON public.blogs(category_id);

CREATE INDEX idx_blogs_status
ON public.blogs(status);

CREATE INDEX idx_blogs_featured
ON public.blogs(featured);

CREATE INDEX idx_blogs_published_at
ON public.blogs(published_at DESC);

------------------------------------------------------------
-- Full-Text Search Index
------------------------------------------------------------

CREATE INDEX idx_blogs_search
ON public.blogs
USING GIN (
    to_tsvector(
        'english',
        coalesce(title, '') || ' ' ||
        coalesce(excerpt, '') || ' ' ||
        coalesce(content, '')
    )
);

-- Continue with Part 2 (Video Categories & Videos)
-- Do NOT add COMMIT here.
-- ==========================================================
-- Part 2 - Video Categories & Videos
-- ==========================================================

------------------------------------------------------------
-- Video Categories
------------------------------------------------------------

CREATE TABLE public.video_categories (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,

    slug TEXT NOT NULL
        UNIQUE,

    description TEXT,

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    display_order INTEGER NOT NULL
        DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Videos
------------------------------------------------------------

CREATE TABLE public.videos (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    author_id UUID NOT NULL,

    category_id UUID NOT NULL,

    title TEXT NOT NULL,

    slug TEXT NOT NULL
        UNIQUE,

    youtube_url TEXT NOT NULL,

    youtube_video_id TEXT NOT NULL
        UNIQUE,

    thumbnail_url TEXT,

    description TEXT,

    duration INTEGER
        CHECK (duration IS NULL OR duration >= 0),

    featured BOOLEAN NOT NULL
        DEFAULT FALSE,

    status content_status NOT NULL
        DEFAULT 'Draft',

    meta_title TEXT,

    meta_description TEXT,

    canonical_url TEXT,

    og_image TEXT,

    published_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    deleted_at TIMESTAMPTZ,

    CONSTRAINT fk_video_author
        FOREIGN KEY (author_id)
        REFERENCES public.profiles(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_video_category
        FOREIGN KEY (category_id)
        REFERENCES public.video_categories(id)
        ON DELETE RESTRICT
);

------------------------------------------------------------
-- Triggers
------------------------------------------------------------

CREATE TRIGGER trg_video_categories_updated_at
BEFORE UPDATE
ON public.video_categories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_videos_updated_at
BEFORE UPDATE
ON public.videos
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Video Category Indexes
------------------------------------------------------------

CREATE INDEX idx_video_categories_name
ON public.video_categories(name);

CREATE INDEX idx_video_categories_active
ON public.video_categories(is_active);

CREATE INDEX idx_video_categories_display_order
ON public.video_categories(display_order);

------------------------------------------------------------
-- Video Indexes
------------------------------------------------------------

CREATE INDEX idx_videos_author
ON public.videos(author_id);

CREATE INDEX idx_videos_category
ON public.videos(category_id);

CREATE INDEX idx_videos_status
ON public.videos(status);

CREATE INDEX idx_videos_featured
ON public.videos(featured);

CREATE INDEX idx_videos_published_at
ON public.videos(published_at DESC);

CREATE INDEX idx_videos_youtube_id
ON public.videos(youtube_video_id);

------------------------------------------------------------
-- Full-Text Search
------------------------------------------------------------

CREATE INDEX idx_videos_search
ON public.videos
USING GIN (
    to_tsvector(
        'english',
        coalesce(title, '') || ' ' ||
        coalesce(description, '')
    )
);

-- Continue with Part 3 (Resource Categories & Resources)
-- Do NOT add COMMIT here.
-- ==========================================================
-- Part 3 - Resource Categories & Resources
-- ==========================================================

------------------------------------------------------------
-- Resource Categories
------------------------------------------------------------

CREATE TABLE public.resource_categories (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,

    slug TEXT NOT NULL
        UNIQUE,

    description TEXT,

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    display_order INTEGER NOT NULL
        DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Resources
------------------------------------------------------------

CREATE TABLE public.resources (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    author_id UUID NOT NULL,

    category_id UUID NOT NULL,

    title TEXT NOT NULL,

    slug TEXT NOT NULL
        UNIQUE,

    description TEXT,

    file_url TEXT NOT NULL,

    file_size BIGINT
        CHECK (file_size IS NULL OR file_size >= 0),

    file_type TEXT,

    thumbnail_url TEXT,

    download_count INTEGER NOT NULL
        DEFAULT 0
        CHECK (download_count >= 0),

    featured BOOLEAN NOT NULL
        DEFAULT FALSE,

    status content_status NOT NULL
        DEFAULT 'Draft',

    meta_title TEXT,

    meta_description TEXT,

    canonical_url TEXT,

    og_image TEXT,

    published_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    deleted_at TIMESTAMPTZ,

    CONSTRAINT fk_resource_author
        FOREIGN KEY (author_id)
        REFERENCES public.profiles(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_resource_category
        FOREIGN KEY (category_id)
        REFERENCES public.resource_categories(id)
        ON DELETE RESTRICT
);

------------------------------------------------------------
-- Triggers
------------------------------------------------------------

CREATE TRIGGER trg_resource_categories_updated_at
BEFORE UPDATE
ON public.resource_categories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_resources_updated_at
BEFORE UPDATE
ON public.resources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Resource Category Indexes
------------------------------------------------------------

CREATE INDEX idx_resource_categories_name
ON public.resource_categories(name);

CREATE INDEX idx_resource_categories_active
ON public.resource_categories(is_active);

CREATE INDEX idx_resource_categories_display_order
ON public.resource_categories(display_order);

------------------------------------------------------------
-- Resource Indexes
------------------------------------------------------------

CREATE INDEX idx_resources_author
ON public.resources(author_id);

CREATE INDEX idx_resources_category
ON public.resources(category_id);

CREATE INDEX idx_resources_status
ON public.resources(status);

CREATE INDEX idx_resources_featured
ON public.resources(featured);

CREATE INDEX idx_resources_published_at
ON public.resources(published_at DESC);

CREATE INDEX idx_resources_download_count
ON public.resources(download_count DESC);

------------------------------------------------------------
-- Full-Text Search
------------------------------------------------------------

CREATE INDEX idx_resources_search
ON public.resources
USING GIN (
    to_tsvector(
        'english',
        coalesce(title, '') || ' ' ||
        coalesce(description, '')
    )
);

-- Continue with Part 4 (FAQ & Announcements)
-- Do NOT add COMMIT here.
-- ==========================================================
-- Part 4 - FAQ & Announcements
-- ==========================================================

------------------------------------------------------------
-- Announcement Priority ENUM
------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'announcement_priority'
    ) THEN

        CREATE TYPE announcement_priority AS ENUM (
            'Low',
            'Medium',
            'High',
            'Critical'
        );

    END IF;
END $$;

------------------------------------------------------------
-- FAQ
------------------------------------------------------------

CREATE TABLE public.faq (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    question TEXT NOT NULL,

    answer TEXT NOT NULL,

    display_order INTEGER NOT NULL
        DEFAULT 0,

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    deleted_at TIMESTAMPTZ
);

------------------------------------------------------------
-- Announcements
------------------------------------------------------------

CREATE TABLE public.announcements (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    author_id UUID NOT NULL,

    title TEXT NOT NULL,

    content TEXT NOT NULL,

    priority announcement_priority NOT NULL
        DEFAULT 'Low',

    starts_at TIMESTAMPTZ,

    ends_at TIMESTAMPTZ,

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    deleted_at TIMESTAMPTZ,

    CONSTRAINT fk_announcement_author
        FOREIGN KEY (author_id)
        REFERENCES public.profiles(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_announcement_dates
        CHECK (
            ends_at IS NULL
            OR starts_at IS NULL
            OR ends_at >= starts_at
        )
);

------------------------------------------------------------
-- Triggers
------------------------------------------------------------

CREATE TRIGGER trg_faq_updated_at
BEFORE UPDATE
ON public.faq
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_announcements_updated_at
BEFORE UPDATE
ON public.announcements
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- FAQ Indexes
------------------------------------------------------------

CREATE INDEX idx_faq_active
ON public.faq(is_active);

CREATE INDEX idx_faq_display_order
ON public.faq(display_order);

------------------------------------------------------------
-- Announcement Indexes
------------------------------------------------------------

CREATE INDEX idx_announcements_author
ON public.announcements(author_id);

CREATE INDEX idx_announcements_priority
ON public.announcements(priority);

CREATE INDEX idx_announcements_active
ON public.announcements(is_active);

CREATE INDEX idx_announcements_starts_at
ON public.announcements(starts_at);

CREATE INDEX idx_announcements_ends_at
ON public.announcements(ends_at);

------------------------------------------------------------
-- Full-Text Search
------------------------------------------------------------

CREATE INDEX idx_faq_search
ON public.faq
USING GIN (
    to_tsvector(
        'english',
        coalesce(question, '') || ' ' ||
        coalesce(answer, '')
    )
);

CREATE INDEX idx_announcements_search
ON public.announcements
USING GIN (
    to_tsvector(
        'english',
        coalesce(title, '') || ' ' ||
        coalesce(content, '')
    )
);

------------------------------------------------------------
-- End of Migration
------------------------------------------------------------

COMMIT;